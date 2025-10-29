import { useFoods } from "@/app-example/hooks/useFoods";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const { foods, loading, addFood, updateFood, deleteFood } = useFoods();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleAddOrUpdate = async () => {
    if (!name.trim() || !price.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập đủ tên và giá món ăn");
      return;
    }

    if (editingId) {
      await updateFood(editingId, { name, price: Number(price) });
      setEditingId(null);
    } else {
      await addFood({ name, price: Number(price) });
    }

    setName("");
    setPrice("");
  };

  const handleEdit = (id: number, currentName: string, currentPrice: number) => {
    setEditingId(id);
    setName(currentName);
    setPrice(String(currentPrice));
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
        <Text>Đang tải dữ liệu...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 25, fontWeight: "bold", marginBottom: 10 }}>
       Food Manager App 
      </Text>

   
      <TextInput
        placeholder="Tên món ăn"
        value={name}
        onChangeText={setName}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 10,
          marginBottom: 10,
        }}
      />
      <TextInput
        placeholder="Giá (VNĐ)"
        value={price}
        keyboardType="numeric"
        onChangeText={setPrice}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 10,
          marginBottom: 10,
          
        }}
      />


      <TouchableOpacity
        onPress={handleAddOrUpdate}
        style={{
          backgroundColor: editingId ? "#f39c12" : "#2ecc71",
          padding: 12,
          borderRadius: 8,
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>
          {editingId ? "Lưu thay đổi" : "Thêm thực phẩm"}
        </Text>
      </TouchableOpacity>

      <FlatList
        data={foods}
        keyExtractor={(item) => item.id?.toString() ?? Math.random().toString()}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 15,
              marginVertical: 5,
              backgroundColor: "#f3f3f3",
              borderRadius: 8,
              flexDirection: "row",
              justifyContent: "space-between",
alignItems: "center",
            }}
          >
            <View>
              <Text style={{ fontSize: 18 }}>{item.name}</Text>
              <Text style={{ color: "gray" }}>{item.price} VNĐ</Text>
            </View>

            <View style={{ flexDirection: "row", gap: 10 }}>
             
              <TouchableOpacity
                onPress={() => handleEdit(item.id!, item.name, item.price)}
                style={{
                  backgroundColor: "#99FF99",
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderRadius: 6,
                }}
              >
                <Text style={{ color: "black", fontWeight: "bold" }}>Sửa</Text>
              </TouchableOpacity>

            
              <TouchableOpacity
                onPress={() => deleteFood(item.id!)}
                style={{
                  backgroundColor: "#FF6666",
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderRadius: 6,
                }}
              >
                <Text style={{ color: "white", fontWeight: "bold" }}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
