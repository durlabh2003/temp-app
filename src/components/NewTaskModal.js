import React, { useState } from 'react';
import { View, Text, TextInput, Modal, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { X, Calendar, Flag, Hash, Plus, Check } from 'lucide-react-native';
import { useApp } from '../context/AppContext';

const NewTaskModal = ({ visible, onClose }) => {
    const { currentTheme, addTask } = useApp();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Medium');

    const handleAdd = () => {
        if (title.trim()) {
            addTask({ title, description, priority });
            setTitle('');
            setDescription('');
            setPriority('Medium');
            onClose();
        }
    };

    const priorityOptions = ['High', 'Medium', 'Low'];

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={[styles.overlay, { backgroundColor: currentTheme.background + 'dd' }]}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.container}
                >
                    <View style={[styles.content, { backgroundColor: currentTheme.surface }]}>
                        <View style={styles.header}>
                            <Text style={[styles.headerTitle, { color: currentTheme.text }]}>New Task</Text>
                            <TouchableOpacity onPress={onClose}>
                                <X color={currentTheme.text} size={24} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView contentContainerStyle={styles.scroll}>
                            <View style={styles.inputWrapper}>
                                <Text style={[styles.label, { color: currentTheme.muted }]}>What needs to be done?</Text>
                                <TextInput
                                    style={[styles.input, { color: currentTheme.text, borderBottomColor: currentTheme.primary + '33' }]}
                                    placeholder="Task Name"
                                    placeholderTextColor={currentTheme.muted + '88'}
                                    value={title}
                                    onChangeText={setTitle}
                                    autoFocus
                                />
                            </View>

                            <View style={styles.inputWrapper}>
                                <Text style={[styles.label, { color: currentTheme.muted }]}>Any extra details?</Text>
                                <TextInput
                                    style={[styles.input, { color: currentTheme.text, borderBottomColor: currentTheme.primary + '33' }]}
                                    placeholder="Description (Optional)"
                                    placeholderTextColor={currentTheme.muted + '88'}
                                    value={description}
                                    onChangeText={setDescription}
                                    multiline
                                />
                            </View>

                            <View style={styles.inputWrapper}>
                                <Text style={[styles.label, { color: currentTheme.muted }]}>Priority</Text>
                                <View style={styles.priorityContainer}>
                                    {priorityOptions.map((opt) => (
                                        <TouchableOpacity
                                            key={opt}
                                            style={[
                                                styles.priorityItem,
                                                {
                                                    backgroundColor: priority === opt ? currentTheme.primary : currentTheme.surface,
                                                    borderColor: currentTheme.primary + '44'
                                                }
                                            ]}
                                            onPress={() => setPriority(opt)}
                                        >
                                            <Text style={[
                                                styles.priorityText,
                                                { color: priority === opt ? '#fff' : currentTheme.text }
                                            ]}>
                                                {opt}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>
                        </ScrollView>

                        <TouchableOpacity
                            style={[styles.addButton, { backgroundColor: currentTheme.primary }]}
                            onPress={handleAdd}
                        >
                            <Check color="#fff" size={24} />
                            <Text style={styles.addButtonText}>Add Task</Text>
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    container: {
        width: '100%',
    },
    content: {
        padding: 24,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        maxHeight: '80%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    scroll: {
        paddingBottom: 20,
    },
    inputWrapper: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    input: {
        fontSize: 18,
        borderBottomWidth: 1,
        paddingVertical: 12,
    },
    priorityContainer: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 8,
    },
    priorityItem: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 16,
        borderWidth: 1,
        alignItems: 'center',
    },
    priorityText: {
        fontWeight: '600',
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: 20,
        gap: 12,
        marginTop: 12,
        elevation: 5,
    },
    addButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    }
});

export default NewTaskModal;
