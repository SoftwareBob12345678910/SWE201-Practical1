import React from 'react';
import { View, Text, StyleSheet, ScrollView} from 'react-native';

export default function KewaRecipeScreen({ navigation }: any) {
    return (
        <ScrollView style={styles.container}>

            {/* Ingredients */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Ingredients</Text>
                <Text style={styles.ingredientText}>• 4 medium potatoes, diced</Text>
                <Text style={styles.ingredientText}>• 2 cups cheddar cheese, grated</Text>
                <Text style={styles.ingredientText}>• 3-4 green chillies, chopped</Text>
                <Text style={styles.ingredientText}>• 1 cup onions, diced</Text>
                <Text style={styles.ingredientText}>• 2 tbsp butter</Text>
                <Text style={styles.ingredientText}>• Salt to taste</Text>
                <Text style={styles.ingredientText}>• 1 cup water</Text>
            </View>

            {/* Instructions */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Instructions</Text>
                <Text style={styles.instructionText}><Text style={styles.bold}>1. Prep:</Text> Boil potatoes until soft, drain and set aside.</Text>
                <Text style={styles.instructionText}><Text style={styles.bold}>2. Sauté:</Text> Heat butter, cook onions and green chillies.</Text>
                <Text style={styles.instructionText}><Text style={styles.bold}>3. Combine:</Text> Add boiled potatoes to the pan.</Text>
                <Text style={styles.instructionText}><Text style={styles.bold}>4. Add Cheese:</Text> Stir in grated cheese until melted.</Text>
                <Text style={styles.instructionText}><Text style={styles.bold}>5. Simmer:</Text> Add water, simmer for 5 minutes.</Text>
                <Text style={styles.instructionText}><Text style={styles.bold}>6. Season:</Text> Add salt and serve hot!</Text>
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
        color: '#FCD34D',
    },
    section: {
        backgroundColor: '#111827',
        padding: 20,
        borderRadius: 12,
        marginBottom: 20,
        borderLeftWidth: 5,
        borderLeftColor: '#FCD34D',
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#FCD34D',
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
        color: '#FCD34D',
    },
});
