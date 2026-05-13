import { View, TextInput , StyleSheet, TouchableOpacity, Text } from 'react-native';



export default function HomeScreen() {
  
  
  return (
    <View style={styles.container}>
      
      
      <View style={styles.formLayout}>
      <Text style={{fontSize: 20, marginBottom: 20, textAlign: 'center'}}>Crie Aqui Sua Conta</Text>
      
      <Text style={{marginLeft:10}}>Digite e-mail:</Text>
      <TextInput
        placeholder="Digite o E-mail"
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

       <Text style={{marginLeft:10}}>Digite senha:</Text> 
      <TextInput
        placeholder="Digite a senha"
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

       <Text style={{marginLeft:10}}>Repita a senha:</Text>
      <TextInput
        placeholder="Digite novamente a senha"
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
      <View style={styles.buttonsLayout}>
        <TouchableOpacity onPress={() => navigation.navigate('/')}>
          <Text style={styles.botao} >Criar Conta</Text>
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
  }
});

