import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
    StyleSheet,
    Text,
    View,
    Button,
    FlatList,
    TextInput,
} from "react-native";
export default function Homescreen({ navigation }) {
    function summa(x, y) {
        let result = "Vastaus: " + (Number(x) + Number(y));
        const historia = x + " + " + y + " = " + (Number(x) + Number(y));
        addList([...list, historia]);
        return setAnswer(result);
    }
    function miinus(x, y) {
        let result = "Vastaus: " + (Number(x) - Number(y));
        const historia = x + " - " + y + " = " + (Number(x) - Number(y));
        addList([...list, historia]);
        return setAnswer(result);
    }

    const [number1, setNumber1] = useState(0);
    const [number2, setNumber2] = useState(0);
    const [answer, setAnswer] = useState(null);
    const [list, addList] = useState([]);

    return (
        <View style={styles.container}>
            <View style={{ flex: 1 }}>
                <Text
                    style={{
                        fontSize: 40,
                        marginTop: 100,
                        fontFamily: "impact",
                        borderBottomWidth: 20,
                    }}
                >
                    Laskin historialla
                </Text>
            </View>
            <Text style={{ fontSize: 20, fontWeight: "bold" }}> {answer} </Text>
            <View style={{ flex: 1.5 }}>
                <TextInput
                    style={{
                        backgroundColor: "white",
                        padding: "5",
                        width: 100,
                        borderBottomWidth: 2,
                    }}
                    keyboardType="numeric"
                    keyboardAppearance="dark"
                    returnKeyType="done"
                    onChangeText={(number1) => setNumber1(number1)}
                    value={number1}
                ></TextInput>
                <TextInput
                    style={{ backgroundColor: "white", padding: "5", width: 100 }}
                    keyboardType="numeric"
                    keyboardAppearance="dark"
                    returnKeyType="done"
                    onChangeText={(number2) => setNumber2(number2)}
                    value={number2}
                ></TextInput>
                <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
                    <Button
                        color="gold"
                        title="+"
                        onPress={() => {
                            summa(number1, number2);
                        }}
                    />
                    <Button
                        color="gold"
                        title="-"
                        onPress={() => {
                            miinus(number1, number2);
                        }}
                    />
                </View>
                <Button
                    title="Historia"
                    onPress={() => navigation.navigate("Historia", { list: list })}
                />

                <StatusBar style="auto" />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ff0404ff",
        alignItems: "center",
        justifyContent: "space-around",
    },
});
