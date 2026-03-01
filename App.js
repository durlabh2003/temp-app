import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView, StatusBar, Dimensions } from 'react-native';
import { Plus, CheckCircle2, Circle, ListTodo, Search, Settings } from 'lucide-react-native';
import Constants from 'expo-constants';
import Animated, { FadeIn, SlideInDown, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

import { AppProvider, useApp } from './src/context/AppContext';
import TaskCard from './src/components/TaskCard';
import NewTaskModal from './src/components/NewTaskModal';
import ThemePicker from './src/components/ThemePicker';

const { width } = Dimensions.get('window');

const MainApp = () => {
  const { tasks, currentTheme, loading } = useApp();
  const [modalVisible, setModalVisible] = useState(false);

  const completedTasks = tasks.filter(t => t.completed).length;
  const progress = tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0;

  if (loading) return <View style={[styles.loading, { backgroundColor: currentTheme.background }]}><Text style={{ color: currentTheme.text }}>Loading...</Text></View>;

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <StatusBar barStyle={currentTheme.background === '#f8fafc' ? 'dark-content' : 'light-content'} />
      <SafeAreaView style={styles.safeArea}>
        {/* Header Section */}
        <Animated.View entering={FadeIn.delay(200)} style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: currentTheme.muted }]}>Hello there!</Text>
            <Text style={[styles.title, { color: currentTheme.text }]}>Your Journey</Text>
          </View>
          <TouchableOpacity style={[styles.iconButton, { backgroundColor: currentTheme.surface }]}>
            <Settings size={20} color={currentTheme.text} />
          </TouchableOpacity>
        </Animated.View>

        {/* Progress Section */}
        <View style={[styles.progressCard, { backgroundColor: currentTheme.surface }]}>
          <View style={styles.progressInfo}>
            <View>
              <Text style={[styles.progressLabel, { color: currentTheme.text }]}>Daily Motivation</Text>
              <Text style={[styles.progressSub, { color: currentTheme.muted }]}>
                {completedTasks}/{tasks.length} tasks completed
              </Text>
            </View>
            <Text style={[styles.percentage, { color: currentTheme.primary }]}>{Math.round(progress)}%</Text>
          </View>
          <View style={[styles.progressBarBg, { backgroundColor: currentTheme.primary + '22' }]}>
            <Animated.View
              style={[
                styles.progressBarFill,
                { backgroundColor: currentTheme.primary, width: `${progress}%` }
              ]}
            />
          </View>
        </View>

        <ThemePicker />

        {/* List Section */}
        <View style={styles.listHeader}>
          <Text style={[styles.listTitle, { color: currentTheme.text }]}>Today's Priority</Text>
          <TouchableOpacity>
            <Search size={20} color={currentTheme.muted} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TaskCard task={item} />}
          contentContainerStyle={styles.listContent}
          style={styles.list}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <ListTodo size={64} color={currentTheme.muted} opacity={0.3} />
              <Text style={[styles.emptyText, { color: currentTheme.muted }]}>No tasks yet. Take the first step!</Text>
            </View>
          }
        />

        {/* Floating Action Button */}
        <TouchableOpacity
          style={[styles.fab, { backgroundColor: currentTheme.primary }]}
          onPress={() => setModalVisible(true)}
        >
          <Plus color="#fff" size={32} />
        </TouchableOpacity>

        <NewTaskModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
        />
      </SafeAreaView>
    </View>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  safeArea: {
    flex: 1,
    paddingTop: Constants.statusBarHeight,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 16,
    fontWeight: '500',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressCard: {
    marginHorizontal: 24,
    marginVertical: 16,
    padding: 24,
    borderRadius: 32,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  progressLabel: {
    fontSize: 18,
    fontWeight: '700',
  },
  progressSub: {
    fontSize: 14,
    marginTop: 4,
  },
  percentage: {
    fontSize: 24,
    fontWeight: '800',
  },
  progressBarBg: {
    height: 10,
    borderRadius: 5,
    width: '100%',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 5,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 8,
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.6,
  },
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 32,
    width: 64,
    height: 64,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  }
});
