import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function Header({ title }: { title: string }) {
  const navigation = useNavigation();
  const route = useRoute();

  const handleLogout = () => {
    navigation.replace('Login');
  };

  const isHome = route.name === 'Home';

  return (
    <View style={styles.container}>
      {!isHome ? (
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>{'‹ Back'}</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.backButton} />
      )}

      <Text style={styles.title}>{title}</Text>

      <TouchableOpacity
        onPress={handleLogout}
        style={styles.logoutButton}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 100,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6200ee',
    paddingHorizontal: 10,
    paddingTop: 16,
  },
  backButton: {
    width: 70,
  },
  backText: {
    color: '#fff',
    fontSize: 16,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  logoutButton: {
    width: 70,
    alignItems: 'flex-end',
  },
  logoutText: {
    color: '#ffcc00',
    fontSize: 14,
    fontWeight: 'bold',
  },
});