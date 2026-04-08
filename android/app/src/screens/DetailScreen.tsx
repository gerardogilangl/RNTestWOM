import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Header from '../components/Header';

export default function DetailScreen({ route }: any) {
  const { post } = route.params;

  return (
    <View style={styles.container}>
      <Header title="Detail" />

      <View style={styles.content}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.body}>{post.body}</Text>

        <Text style={styles.id}>Post ID: {post.id}</Text>
        <Text style={styles.userId}>User ID: {post.userId}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    padding: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 15,
  },
  id: {
    fontSize: 12,
    color: 'gray',
  },
  userId: {
    fontSize: 12,
    color: 'gray',
  },
});