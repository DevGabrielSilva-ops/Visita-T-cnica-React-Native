import { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { router } from 'expo-router';

export default function CadastroScreen() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  
 const salvarDados = async () => {
    if (!email || !senha || !confirmarSenha) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }

    if (senha !== confirmarSenha) {
      alert("As senhas não coincidem!");
      return;
    }

    try {
      const resposta = await fetch('http://192.168.10.127:3000/usuarios/registrar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, senha })
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        alert("Conta criada com sucesso!");
        setEmail("");
        setSenha("");
        setConfirmarSenha("");
        router.push('/'); 
      } else {
        alert(dados.detalhe || dados.error || "Ocorreu um erro ao criar a conta.");
      }
    } catch (error) {
      console.error('ERRO DETALHADO:', error);
      alert("Erro de conexão. Verifique se o celular está no mesmo Wi-Fi que o PC e se o servidor Node está rodando.");
    }
  }
  
  return (
    <View style={styles.container}>
      <View style={styles.formLayout}>
        <Text style={{fontSize: 20, marginBottom: 20, textAlign: 'center'}}>Crie Aqui Sua Conta</Text>
        
        <Text style={{marginLeft: 10}}>Digite e-mail:</Text>
        <TextInput
          placeholder="Digite o E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        <Text style={{marginLeft: 10}}>Digite senha:</Text> 
        <TextInput
          placeholder="Digite a senha"
          value={senha}
          secureTextEntry={true}
          autoCapitalize="none"
          onChangeText={setSenha}
          style={styles.input}
        /> 

        <Text style={{marginLeft: 10}}>Repita a senha:</Text>
        <TextInput
          placeholder="Digite novamente a senha"
          value={confirmarSenha}
          secureTextEntry={true}
          autoCapitalize="none"
          onChangeText={setConfirmarSenha}
          style={styles.input}
        /> 

        <View style={styles.buttonsLayout}>
          <TouchableOpacity onPress={salvarDados}>
            <Text style={styles.botao}>Criar Conta</Text>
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
    color: 'black',
  },
  botao: {
    width: 300,
    height: 30,
    borderRadius: 6,
    textAlign: 'center',
    marginLeft: 9,
    paddingTop: 4,
    backgroundColor: 'rgb(2, 145, 255)',
    color: 'white',
    fontWeight: 'bold',
  },
  formLayout: {
    display: 'flex',
    justifyContent: 'flex-end',
    boxShadow: '1px 8px 12px rgba(0, 0, 0, 0.45)',
    padding: 40,
    borderRadius: 6,
  },
  buttonsLayout: { display: 'flex', flexDirection: 'row', marginTop: 10 }
});
