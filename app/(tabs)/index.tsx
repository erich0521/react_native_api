import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import api from '../../api/axiosConfig';

interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export default function Index() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<{ name: string } | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const totalUsers = users.length;

  const fetchUsers = useCallback(async () => {
    try {
      const res = await api.get('/api/users');
      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (err: any) {
      console.log('Failed to fetch users', err);
      setUsers([]);
    }
  }, []);

  useEffect(() => {
    const loadUser = async () => {
      const stored = await AsyncStorage.getItem('user');
      if (stored) setCurrentUser(JSON.parse(stored));
    };
    loadUser();
    fetchUsers();

    // "live" polling every 5 seconds
    const interval = setInterval(fetchUsers, 5000);
    return () => clearInterval(interval);
  }, [fetchUsers]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchUsers();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.welcome}>Welcome, {currentUser?.name || 'User'}</Text>
      </View>

      <View style={styles.liveChip}>
        <View style={styles.liveDot} />
        <Text style={styles.liveText}>Live</Text>
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total in Database</Text>
          <Text style={styles.summaryValue}>{totalUsers}</Text>
        </View>
      </View>

      <Text style={styles.subtitle}>Registered Users</Text>

      <View style={styles.tableCard}>
        <View style={styles.tableHeader}>
          <Text style={[styles.cell, styles.headerText, { flex: 1 }]}>ID</Text>
          <Text style={[styles.cell, styles.headerText, { flex: 2 }]}>Name</Text>
          <Text style={[styles.cell, styles.headerText, { flex: 3 }]}>Email</Text>
        </View>

        <FlatList
          data={users}
          keyExtractor={(item) => item.id.toString()}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#164726" />}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No users found yet.</Text>
            </View>
          }
          renderItem={({ item, index }) => (
            <View style={[styles.row, index % 2 === 1 && styles.rowAlt]}>
              <Text style={[styles.cell, styles.cellId, { flex: 1 }]}>{item.id}</Text>
              <Text style={[styles.cell, styles.cellName, { flex: 2 }]}>{item.name}</Text>
              <Text style={[styles.cell, styles.cellEmail, { flex: 3 }]}>{item.email}</Text>
            </View>
          )}
          ItemSeparatorComponent={() => null}
        />
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => router.replace('/auth/logout')}
          activeOpacity={0.8}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingHorizontal: 16, 
    paddingTop: 50, 
    backgroundColor: '#F4F6F5', 
    position: 'relative' 
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  welcome: {
    flex: 1,
    fontSize: 24,
    fontWeight: '700',
    color: '#164726',
    letterSpacing: 0.2,
    marginRight: 10,
  },
  summaryRow: {
    marginBottom: 18,
  },
  summaryCard: {
    backgroundColor: '#164726',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  summaryLabel: {
    color: '#DCE8DF',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  summaryValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 4,
  },
  liveChip: {
    position: 'absolute',
    top: 50,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5EB',
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2E7D32',
    marginRight: 6,
  },
  liveText: {
    color: '#2E7D32',
    fontWeight: '700',
    fontSize: 13,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 10,
    color: '#1F2A24',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    opacity: 0.7,
  },
  tableCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#164726',
    paddingVertical: 13,
    paddingHorizontal: 10,
  },
  headerText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 14,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF1EF',
    alignItems: 'center',
  },
  rowAlt: {
    backgroundColor: '#FAFBFA',
  },
  cell: { fontSize: 14 },
  cellId: { color: '#8A948E', fontWeight: '600' },
  cellName: { color: '#1F2A24', fontWeight: '600' },
  cellEmail: { color: '#4A554E' },
  emptyState: {
    paddingVertical: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: '#6B756F',
    fontSize: 14,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 18,
  },
  logoutButton: {
    alignSelf: 'center',
    backgroundColor: '#C62828',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#C62828',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 3,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 0.3,
  },
});