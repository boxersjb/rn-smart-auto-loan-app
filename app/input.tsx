import { StyleSheet, Text, View, Image, ScrollView, TextInput, TouchableOpacity } from 'react-native'


export default function Input() {
    return (
        <ScrollView contentContainerStyle={styles.container}>

            <Image style={styles.imglogo} source={require('../assets/images/car.png')} />
            <View style={{ width: "100%", backgroundColor: "#ffffff", top: -60, borderRadius: 50, alignItems: "center", }}>
                <View style={styles.subContainer}>

                    <Text style={styles.txtHeader}>คำนวณค่างวดรถ</Text>
                    <View style={styles.inputContainer}>
                        <Text style={styles.txtSub}>ราคารถ(บาท)</Text>
                        <TextInput style={styles.txtinput} placeholder="กรอกราคารถ" />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={styles.txtSub}>เลือกเงินดาวน์ (%)</Text>

                        <ScrollView
                            style={styles.chipScroll}
                            contentContainerStyle={styles.chipGroup}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                        >
                            <TouchableOpacity style={styles.chip}>
                                <Text style={styles.chipText}>5%</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.chip}>
                                <Text style={styles.chipText}>10%</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.chip}>
                                <Text style={styles.chipText}>15%</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.chip}>
                                <Text style={styles.chipText}>20%</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.chip, styles.chipActive]}>
                                <Text style={styles.chipTextActive}>25%</Text>
                            </TouchableOpacity>
                        </ScrollView>

                        <View style={styles.inputContainer}>
                            <Text style={styles.txtSub}>ระยะเวลาผ่อน (งวด)</Text>

                            <View style={styles.chipGroup}>
                                <TouchableOpacity style={styles.chip}>
                                    <Text style={styles.chipText}>24</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.chip}>
                                    <Text style={styles.chipText}>36</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={[styles.chip, styles.chipActive]}>
                                    <Text style={styles.chipTextActive}>48</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.chip}>
                                    <Text style={styles.chipText}>60</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.chip}>
                                    <Text style={styles.chipText}>72</Text>
                                </TouchableOpacity>

                            </View>
                        </View>

                        <View style={styles.inputContainer}>
                            <Text style={styles.txtSub}>ดอกเบี้ย (%ต่อปี)</Text>
                            <TextInput style={styles.txtinput} placeholder="กรอกราคารถ" />
                        </View>

                        <TouchableOpacity style={[styles.btnCalculate]}>
                            <Text style={styles.txtCalculate}>คำนวณ</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.resultContainer}>
                        <Text style={styles.txtResultHead}>ยอดชำระ</Text>
                        <Text style={styles.txtResultNum}>0</Text>
                    </View>
                </View>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    resultContainer: {
        marginTop: 30,
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 50,
        backgroundColor: '#ffffff',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        borderRadius: 10,
        marginBottom: 30,
        elevation: 3,
    },
    txtResultNum: {
        fontSize: 45,
        fontWeight: 'bold',
        color: '#3bf2ff',
        fontFamily: 'Kanit_400Regular',
    },
    txtResultHead: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
        fontFamily: 'Kanit_400Regular',
    },
    btnCalculate: {
        backgroundColor: '#1C273C',
        paddingVertical: 15,
        borderRadius: 10,
        marginTop: 30,
        alignItems: 'center',
    },
    txtCalculate: {
        color: '#FFFFFF',
        fontFamily: 'Kanit_700Bold',
        fontSize: 30,
    },
    imglogo: {
        width: "100%",
        height: 250,
        marginBottom: 20,
        borderRadius: 20,
    },
    container: {
        backgroundColor: "#ebebeb",
    },
    subContainer: {
        flex: 1,
        padding: 20,
        width: "90%",
    },
    txtHeader: {
        marginTop: 20,
        fontSize: 35,
        // fontWeight: "bold",
        color: "#ff0000",
        fontFamily: "Kanit_700Bold",
    },
    txtSub: {
        fontSize: 20,
        color: "#5f5e5e",
        fontFamily: "Kanit_700Bold",
    },
    inputContainer: {
        marginTop: 30,
    },
    txtinput: {
        backgroundColor: "white",
        paddingHorizontal: 15,
        borderRadius: 10,
        marginTop: 15,
        borderWidth: 1,
        borderColor: '#d4d4d4',
        fontSize: 20,
        fontFamily: 'Kanit_400Regular',
    },
    chipGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        marginTop: 15,
    },
    chipScroll: {
        marginTop: 15,
    },
    chip: {
        backgroundColor: '#F0F3F8',
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 50,
        minWidth: 60,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    chipActive: {
        backgroundColor: '#1C273C',
        borderColor: '#1C273C',
    },
    chipText: {
        color: '#5F6D7E',
        fontWeight: '500',
        fontFamily: 'Kanit_400Regular',
        fontSize: 25,
    },
    chipTextActive: {
        color: '#FFFFFF',
        fontFamily: 'Kanit_700Bold',
        fontSize: 25,
    },
})