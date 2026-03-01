import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CheckCircle2, Circle, Trash2, Clock, PlayCircle } from 'lucide-react-native';
import Animated, { FadeInRight, FadeOutLeft, Layout } from 'react-native-reanimated';
import { useApp } from '../context/AppContext';
import { format } from 'date-fns';

const TaskCard = ({ task }) => {
    const { currentTheme, toggleTask, deleteTask } = useApp();

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'High': return '#f43f5e';
            case 'Medium': return '#fbbf24';
            default: return '#10b981';
        }
    };

    return (
        <Animated.View
            entering={FadeInRight}
            exiting={FadeOutLeft}
            layout={Layout.springify()}
            style={[styles.card, { backgroundColor: currentTheme.surface }]}
        >
            <TouchableOpacity
                style={styles.checkWrapper}
                onPress={() => toggleTask(task.id)}
            >
                {task.completed ? (
                    <CheckCircle2 color={currentTheme.success} size={24} />
                ) : (
                    <Circle color={currentTheme.muted} size={24} />
                )}
            </TouchableOpacity>

            <View style={styles.content}>
                <Text style={[
                    styles.title,
                    { color: currentTheme.text },
                    task.completed && styles.completedText
                ]}>
                    {task.title}
                </Text>

                <View style={styles.meta}>
                    <View style={styles.metaItem}>
                        <Clock size={12} color={currentTheme.muted} />
                        <Text style={[styles.metaText, { color: currentTheme.muted }]}>
                            {format(new Date(task.createdAt), 'MMM dd, p')}
                        </Text>
                    </View>

                    <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(task.priority) + '22' }]}>
                        <Text style={[styles.priorityText, { color: getPriorityColor(task.priority) }]}>
                            {task.priority || 'Low'}
                        </Text>
                    </View>
                </View>

                {task.description ? (
                    <Text style={[styles.description, { color: currentTheme.muted }]} numberOfLines={2}>
                        {task.description}
                    </Text>
                ) : null}
            </View>

            <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteTask(task.id)}
            >
                <Trash2 size={20} color={currentTheme.error} />
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    card: {
        padding: 16,
        borderRadius: 20,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 3,
    },
    checkWrapper: {
        marginRight: 16,
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    completedText: {
        textDecorationLine: 'line-through',
        opacity: 0.6,
    },
    meta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 4,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    metaText: {
        fontSize: 12,
    },
    priorityBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 12,
    },
    priorityText: {
        fontSize: 10,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    description: {
        fontSize: 12,
        marginTop: 4,
    },
    deleteButton: {
        marginLeft: 16,
        padding: 8,
    }
});

export default TaskCard;
