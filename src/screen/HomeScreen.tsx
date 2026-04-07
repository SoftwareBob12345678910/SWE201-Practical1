import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }: any) {
    return (
        <View style={styles.container}>

            {/* Main Title */}
            <View style={styles.middleContent}>
                <Text style={styles.dishTitle}>Bhutanese Dish</Text>
                <Text style={styles.subtitle}>Traditional Recipes</Text>
            </View>

            {/* Bottom Nav Button */}
            <TouchableOpacity 
                style={styles.button}
                onPress={() => navigation.navigate('Recipes')}
            >
                <Text style={styles.buttonText}>Explore Recipes</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#1F2937',
        paddingVertical: 40,
    },
    middleContent: {
        alignItems: 'center',
    },
    dishTitle: {
        fontSize: 48,
        fontWeight: '900',
        color: '#FCD34D',
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#D1D5DB',
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#DC2626',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 25,
        marginBottom: 20,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
        textAlign: 'center',
    },
});
