import { useRef, useState } from 'react';
import { View, TextInput , StyleSheet, TouchableOpacity, Text, Image } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';




export default function HomeScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [foto, setFoto] = useState(null);
  const cameraRef = useRef(null);
  
  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center', marginBottom: 20 }}>
          Permita a Camera Para que ela retire fotos.
        </Text>
        <TouchableOpacity onPress={requestPermission}>
          <Text style={styles.botao}>Solicitar Permissão da Camera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const tirarFoto = async () => {
    if (cameraRef.current) {
      const result = await (cameraRef.current as any).takePictureAsync();
      setFoto(result.uri); //  salva o caminho da imagem
    }
  };

  return (
    <View style={styles.container}>
      
      
      <View style={styles.formLayout}>
      <Text style={{fontSize: 20, marginBottom: 20, textAlign: 'center'}}>Agende Aqui A Visita</Text>
      
      <Text style={{marginLeft:10}}>Nome do Local:</Text>
      <TextInput
        placeholder="Digite o nome do local"
        style={{
          height: 40,
          width: 300,
          backgroundColor: 'rgb(205, 205, 205)',
          
          borderRadius: 6,
          margin: 10,
          
          paddingLeft: 10,
          color: 'black'
        }}
      />

       <Text style={{marginLeft:10}}>Observações:</Text> 
      <TextInput
        placeholder="Digite as observações"
        style={{
          height: 40,
           width: 300,
           
          backgroundColor: 'rgb(205, 205, 205)',
            
          borderRadius: 6,
          margin: 10,
          paddingLeft: 10,
          color: 'black',
        }}
      /> 

      {foto ? (
              <>
                <Image source={{ uri: foto }} style={styles.image} />
                <TouchableOpacity onPress={() => setFoto(null)}>
                    <Text>Tirar outra Foto</Text>
                </TouchableOpacity>
                
              </>
            ) : (
              <>
                <CameraView ref={cameraRef} style={styles.camera} />
                <TouchableOpacity onPress={tirarFoto}>
                    <Text>Tirar Foto</Text>
                </TouchableOpacity>
              </>
            )} 
      <View style={styles.buttonsLayout}>
        <TouchableOpacity onPress={() => navigation.navigate('/agendaVisitas')}>
          <Text style={styles.botao} >Adicionar Visita</Text>
        </TouchableOpacity>
      
      </View>
         
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    
  },

  botao: {
    width: 300,
    height: 30,
    borderRadius: 6,
    textAlign: 'center',
    marginLeft: 9,
      paddingTop: 2,
      backgroundColor: 'rgb(2, 145, 255)',
      color: 'white',
      

  },


  formLayout: {
      display: 'flex',
      justifyContent: 'flex-end',
      boxShadow: '1px 8px 12px rgba(0, 0, 0, 0.45)',
      padding: 40,
      borderRadius: 6,
        
      
  },

  buttonsLayout: {
    display: 'flex',
    flexDirection: 'row',
    gap: 160,
  },

  camera: { flex: 1 },
  image: { flex: 1 },
});

