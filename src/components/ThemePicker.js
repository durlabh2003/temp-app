import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { themes } from '../styles/theme';

const ThemePicker = () => {
    const { currentTheme, theme: currentThemeName, saveTheme } = useApp();

    return (
        <View style={styles.container}>
            <Text style={[styles.title, { color: currentTheme.text }]}>Personalize your space</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {Object.keys(themes).map((themeName) => {
                    const theme = themes[themeName];
                    const isSelected = currentThemeName === themeName;

                    return (
                        <TouchableOpacity
                            key={themeName}
                            style={[
                                styles.themeButton,
                                {
                                    backgroundColor: theme.surface,
                                    borderColor: isSelected ? currentTheme.primary : 'transparent',
                                    borderWidth: isSelected ? 3 : 0,
                                    shadowColor: theme.primary,
                                    shadowOpacity: isSelected ? 0.3 : 0,
                                    shadowRadius: isSelected ? 5 : 0,
                                }
                            ]}
                            onPress={() => saveTheme(themeName)}
                        >
                            <View style={[styles.colorPreview, { backgroundColor: theme.primary }]} />
                            <Text style={[styles.themeName, { color: theme.text }]}>
                                {themeName.charAt(0).toUpperCase() + themeName.slice(1)}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 24,
        paddingLeft: 24,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
    },
    scroll: {
        paddingRight: 24,
        gap: 16,
    },
    themeButton: {
        padding: 12,
        borderRadius: 20,
        minWidth: 100,
        alignItems: 'center',
        gap: 8,
        elevation: 2,
    },
    colorPreview: {
        width: 24,
        height: 24,
        borderRadius: 12,
    },
    themeName: {
        fontSize: 14,
        fontWeight: '600',
    }
});

export default ThemePicker;
