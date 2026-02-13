import * as AC from "@bacons/apple-colors";
import { View, Text } from "react-native";

export default function TraitChip({
  label,
  emoji,
}: {
  label: string;
  emoji: string;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: AC.secondarySystemGroupedBackground,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 20,
        borderCurve: "continuous",
      }}
    >
      <Text style={{ fontSize: 16 }}>{emoji}</Text>
      <Text
        style={{
          fontSize: 15,
          fontWeight: "500",
          color: AC.label,
        }}
      >
        {label}
      </Text>
    </View>
  );
}
