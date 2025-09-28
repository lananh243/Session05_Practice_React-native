import App from '@/components/b1/App'
import Counter from '@/components/Counter';
import LikeButton from '@/components/LikeButton';
import LoginForm from '@/components/LoginForm';
import TodoList from '@/components/b6/TodoList';
import React from 'react'
import { ScrollView, StyleSheet, Text } from 'react-native'
import Calculator from '@/components/b8/Calculator';
import TrafficLight from '@/components/TrafficLight';
import ColorPicker from '@/components/b10/ColorPicker';

export default function HomePage() {
  return (
    <>
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Bài 1</Text>
            <App />
            <Text style={styles.title}>Bài 3</Text>
            <Counter/>
            <Text style={styles.title}>Bài 4</Text>
            <LikeButton/>
            <Text style={styles.title}>Bài 5</Text>
            <LoginForm/>
            <Text style={styles.title}>Bài 6, 7</Text>
            <TodoList/>
            <Text style={styles.title}>Bài 8</Text>
            <Calculator/>
            <Text style={styles.title}>Bài 9</Text>
            <TrafficLight/>
            <Text style={styles.title}>Bài 10</Text>
            <ColorPicker/>
        </ScrollView>
    </>
  )
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      marginTop: 20,
  },
  title: {
      fontSize: 18,
      fontWeight: "bold",
      textAlign: "center",
      marginVertical: 12,
  },
});
