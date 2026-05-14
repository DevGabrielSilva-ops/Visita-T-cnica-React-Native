import { View, StyleSheet, TouchableOpacity, Text, TextInput } from 'react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const validarDados = async () => { 
    if (!email || !senha) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    try {
    
      const resposta = await fetch('http://192.168.10.127:3000/usuarios/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, senha })
      });

      const dados = await resposta.json();

      if (resposta.ok && dados.success) {
        
        await AsyncStorage.setItem('usuario_id', String(dados.user.id));
        router.push('/agendaVisitas');
      } else {
        alert(dados.error || "E-mail ou senha incorretos!");
      }
    } catch (error) { 
      console.log("Erro de conexão com o servidor:", error);
      alert("Não foi possível conectar ao servidor. Verifique se o backend está ativo.");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.formLayout}>
        <Text style={{fontSize: 20, marginBottom: 20, textAlign: 'center'}}>Faça Login Para Visita</Text>
        <Text style={{fontSize: 14, textAlign: 'center', color: 'gray'}}>Caso não tenha uma conta, clique em Registrar</Text>
        
        <TextInput
          placeholder="Digite o E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        <TextInput
          placeholder="Digite a senha"
          value={senha}
          secureTextEntry={true}
          autoCapitalize="none"
          onChangeText={setSenha}
          style={styles.input}
        /> 

        <View style={styles.buttonsLayout}>
          <TouchableOpacity onPress={validarDados}>
            <Text style={styles.botao}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/cadastro')}>
            <Text style={{marginLeft: 48}}>Registrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  input: {
    height: 40,
    width: 300,
    backgroundColor: 'rgb(205, 205, 205)',
    borderRadius: 6,
    margin: 10,
    paddingLeft: 10,
    color: 'black'
  },
  botao: {
    width: 100,
    height: 25,
    borderRadius: 6,
    textAlign: 'center',
    marginLeft: 9,
    paddingTop: 2,
    backgroundColor: 'rgb(6, 87, 251)',
    color: 'white',
  },
  formLayout: {
    display: 'flex',
    justifyContent: 'flex-end',
    boxShadow: '1px 8px 12px rgba(0, 0, 0, 0.45)', 
    padding: 40,
    borderRadius: 6,
  },
  buttonsLayout: { display: 'flex', flexDirection: 'row', gap: 100 }
});
