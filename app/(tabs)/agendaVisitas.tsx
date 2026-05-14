import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';



export default function HomeScreen() {
  
  
  return (
    <View style={styles.container}>
      
      
      <View style={styles.formLayout}>
      
      <Text style={{fontSize: 18, fontWeight: 'bold', textAlign: 'center'}}>Agende As Visitas:</Text>

      <TouchableOpacity onPress={() => router.push("/adicionaVisitas")}>
        <Text style={{backgroundColor: 'rgb(2, 145, 255)', fontSize:16, color: 'white', marginTop: 20, padding: 10, textAlign: 'center', borderRadius: 6}}>Adicionar Visitas</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/')}>
        <Text style={{backgroundColor: 'rgb(246, 33, 0)', fontSize:16, color: 'white', marginTop: 20, padding: 10, textAlign: 'center', borderRadius: 6}}>Sair</Text>
      </TouchableOpacity>
   

       
     
         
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




  formLayout: {
      display: 'flex',
      justifyContent: 'flex-end',
      boxShadow: '1px 8px 12px rgba(0, 0, 0, 0.45)',
      padding: 40,
      borderRadius: 6,
        
      
  },


});

