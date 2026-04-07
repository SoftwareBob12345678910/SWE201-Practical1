import React from 'react';
import { View, Text, StyleSheet, ScrollView,} from 'react-native';

export default function EmaRecipeScreen({ navigation }: any) {
    return (
        <ScrollView style={styles.container}>

            {/* Ingredients */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Ingredients</Text>
                <Text style={styles.ingredientText}>• 6 fresh green chillies, halved</Text>
                <Text style={styles.ingredientText}>• 2 cups cheddar cheese, grated</Text>
                <Text style={styles.ingredientText}>• 1 cup onions, diced</Text>
                <Text style={styles.ingredientText}>• 2 tbsp butter</Text>
                <Text style={styles.ingredientText}>• 1 cup tomatoes, chopped</Text>
                <Text style={styles.ingredientText}>• Salt and pepper to taste</Text>
                <Text style={styles.ingredientText}>• 1/2 cup milk</Text>
            </View>

            {/* Instructions */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Instructions</Text>
                <Text style={styles.instructionText}><Text style={styles.bold}>1. Prep:</Text> Remove seeds from green chillies (optional for less heat).</Text>
                <Text style={styles.instructionText}><Text style={styles.bold}>2. Sauté:</Text> Heat butter in a pan, add onions and cook until soft.</Text>
                <Text style={styles.instructionText}><Text style={styles.bold}>3. Add Chillies:</Text> Add prepared chillies and tomatoes, cook for 3 minutes.</Text>
                <Text style={styles.instructionText}><Text style={styles.bold}>4. Cheese Time:</Text> Add grated cheese and stir until melted.</Text>
                <Text style={styles.instructionText}><Text style={styles.bold}>5. Finish:</Text> Add milk, salt, and pepper. Simmer for 5 minutes.</Text>
                <Text style={styles.instructionText}><Text style={styles.bold}>6. Serve:</Text> Enjoy hot with rice or bread!</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1F2937',
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    title: {
        fontSize: 40,
        fontWeight: '900',
        color: '#FFFFFF',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#86EFAC',
    },
    section: {
        backgroundColor: '#111827',
        padding: 20,
        borderRadius: 12,
        marginBottom: 20,
        borderLeftWidth: 5,
        borderLeftColor: '#86EFAC',
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#86EFAC',
        marginBottom: 15,
    },
    ingredientText: {
        fontSize: 16,
        color: '#E5E7EB',
        marginBottom: 10,
        lineHeight: 22,
    },
    instructionText: {
        fontSize: 15,
        color: '#E5E7EB',
        marginBottom: 12,
        lineHeight: 24,
    },
    bold: {
        fontWeight: '800',
        color: '#86EFAC',
    },
});
