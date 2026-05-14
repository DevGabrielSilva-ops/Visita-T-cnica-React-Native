import React, { useRef, useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  Button,
  ScrollView,
  Alert
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import MapView, { MapPressEvent, Marker } from 'react-native-maps';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AgendarVisitaScreen() {
  const [nomeLocal, setNomeLocal] = useState("");
  const [observacao, setObservacao] = useState("");
  const [foto, setFoto] = useState<string | null>(null);
  const [dataExibicao, setDataExibicao] = useState("");
  const [dataMySQL, setDataMySQL] = useState("");

  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  const [region] = useState({
    latitude: -23.55052,
    longitude: -46.6333,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });

  const [localSelecionado, setLocalSelecionado] = useState({
    latitude: -23.5505,
    longitude: -46.6333,
  });

  const clickMapa = (event: MapPressEvent) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setLocalSelecionado({ latitude, longitude });
  };

  const tirarFoto = async () => {
    if (cameraRef.current) {
      try {
        const result = await cameraRef.current.takePictureAsync();
        if (result) {
          setFoto(result.uri);
          const agora = new Date();

          setDataExibicao(agora.toLocaleDateString('pt-BR') + " " + agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));

          const ano = agora.getFullYear();
          const mes = String(agora.getMonth() + 1).padStart(2, '0');
          const dia = String(agora.getDate()).padStart(2, '0');
          const hora = String(agora.getHours()).padStart(2, '0');
          const minuto = String(agora.getMinutes()).padStart(2, '0');
          const segundo = String(agora.getSeconds()).padStart(2, '0');
          setDataMySQL(`${ano}-${mes}-${dia} ${hora}:${minuto}:${segundo}`);
        }
      } catch (error) {
        console.log("Erro ao tirar foto:", error);
      }
    }
  };

  const enviarVisitaAPI = async () => {
    if (!nomeLocal.trim()) {
      Alert.alert("Erro", "O nome do local é obrigatório.");
      return;
    }
    if (!foto) {
      Alert.alert("Erro", "É obrigatório registrar uma foto da visita.");
      return;
    }

    try {
      const usuarioId = await AsyncStorage.getItem('usuario_id');
      if (!usuarioId) {
        Alert.alert("Erro de Sessão", "ID do funcionário não localizado. Refaça o login.");
        return;
      }

      const formData = new FormData();
      formData.append('usuario_id', usuarioId);
      formData.append('nome_local', nomeLocal);
      formData.append('observacao', observacao);
      formData.append('latitude', String(localSelecionado.latitude));
      formData.append('longitude', String(localSelecionado.longitude));
      formData.append('data_hora', dataMySQL);

      const nomeArquivo = foto.split('/').pop() || 'visita.jpg';
      const match = /\.(\w+)$/.exec(nomeArquivo);
      const tipoArquivo = match ? `image/${match}` : `image/jpeg`;

      formData.append('foto', {
        uri: foto,
        name: nomeArquivo,
        type: tipoArquivo,
      } as any);


      const resposta = await fetch('http://192.168.10.127:3000/visitas', {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        Alert.alert("Sucesso", "Visita registrada no banco MySQL com êxito!");
        router.push('/agendaVisitas');
      } else {
        Alert.alert("Erro de API", dados.error || "Ocorreu uma falha ao persistir dados.");
      }
    } catch (error) {
      console.log("Erro ao enviar dados para a API:", error);
      Alert.alert("Falha de Rede", "Não foi possível estabelecer contato com o backend.");
    }
  };

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ marginBottom: 20, textAlign: 'center' }}>Precisamos de permissão para usar a câmera.</Text>
        <Button title="Permitir Acesso" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.formLayout}>
        <Text style={styles.title}>Agendar Visita Técnica</Text>

        <Text style={styles.label}>Nome do Local:</Text>
        <TextInput placeholder="Ex: Condomínio Solar" value={nomeLocal} onChangeText={setNomeLocal} style={styles.input} />

        <Text style={styles.label}>Observações:</Text>
        <TextInput placeholder="Descreva o problema..." multiline value={observacao} onChangeText={setObservacao} style={[styles.input, styles.textArea]} />

        <View style={styles.cameraContainer}>
          {foto ? (
            <View style={{ alignItems: 'center' }}>
              <Image source={{ uri: foto }} style={styles.preview} />
              <TouchableOpacity onPress={() => setFoto(null)} style={styles.botaoTrocar}>
                <Text style={{ color: 'red', fontWeight: 'bold' }}>Tirar outra Foto</Text>
              </TouchableOpacity>
              <Text style={styles.timestamp}>Capturado em: {dataExibicao}</Text>
            </View>
          ) : (
            <View style={{ alignItems: 'center' }}>
              <CameraView ref={cameraRef} style={styles.camera} facing="back" />
              <TouchableOpacity onPress={tirarFoto} style={styles.botaoFoto}>
                <Text style={styles.textBranco}>Capturar Foto da Visita</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <Text style={styles.label}>Localização no Mapa:</Text>
        <View style={styles.mapContainer}>
          <MapView style={styles.map} initialRegion={region} onPress={clickMapa}>
            <Marker draggable coordinate={localSelecionado} onDragEnd={(e) => setLocalSelecionado(e.nativeEvent.coordinate)} title='Local da Visita' />
          </MapView>
        </View>

        <View style={styles.buttonsLayout}>
          <TouchableOpacity style={styles.botaoSalvar} onPress={enviarVisitaAPI}>
            <Text style={styles.textBranco}>Confirmar e Agendar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, alignItems: 'center', paddingVertical: 40, backgroundColor: '#f5f5f5' },
  formLayout: { width: '90%', padding: 20, borderRadius: 15, backgroundColor: '#fff', elevation: 4 },
  title: { fontSize: 22, marginBottom: 20, textAlign: 'center', fontWeight: 'bold' },
  label: { fontSize: 14, fontWeight: '600', color: '#555', marginBottom: 5 },
  input: { height: 45, backgroundColor: '#f0f0f0', borderRadius: 8, marginBottom: 15, paddingHorizontal: 15 },
  textArea: { height: 80, textAlignVertical: 'top', paddingTop: 10 },
  cameraContainer: { marginVertical: 15, alignItems: 'center' },
  camera: { width: 280, height: 280, borderRadius: 15, overflow: 'hidden' },
  preview: { width: 280, height: 280, borderRadius: 15 },
  botaoFoto: { backgroundColor: '#0291FF', padding: 12, borderRadius: 8, marginTop: 10, width: 280, alignItems: 'center' },
  timestamp: { marginTop: 8, fontSize: 12, color: '#888', fontStyle: 'italic' },
  mapContainer: { width: '100%', height: 220, borderRadius: 12, overflow: 'hidden', marginTop: 5 },
  map: { width: '100%', height: '100%' },
  botaoSalvar: { backgroundColor: '#28a745', padding: 15, borderRadius: 10, width: '100%', alignItems: 'center', marginTop: 20 },
  textBranco: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  botaoTrocar: { marginTop: 10, padding: 5 },
  buttonsLayout: { width: '100%', alignItems: 'center' }
});
