import * as AC from "@bacons/apple-colors";
import { Image } from "expo-image";
import { View, Text } from "react-native";

type InfoCardProps = {
  icon: string;
  iconColor: string;
  title: string;
  value: string;
};

export default function InfoCard({ icon, iconColor, title, value }: InfoCardProps) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: AC.secondarySystemGroupedBackground,
        borderRadius: 16,
        borderCurve: "continuous",
        padding: 14,
        gap: 8,
        minWidth: 100,
      }}
    >
      {process.env.EXPO_OS === "ios" ? (
        <Image
          source={`sf:${icon}`}
          style={{ fontSize: 20, color: iconColor, width: 24, height: 24 }}
        />
      ) : (
        <Text style={{ fontSize: 20 }}>{icon === "scalemass" ? "⚖️" : icon === "ruler" ? "📏" : icon === "calendar" ? "📅" : "🐾"}</Text>
      )}
      <View style={{ gap: 2 }}>
        <Text
          selectable
          style={{
            fontSize: 13,
            color: AC.secondaryLabel,
            fontWeight: "500",
          }}
        >
          {title}
        </Text>
        <Text
          selectable
          style={{
            fontSize: 17,
            fontWeight: "600",
            color: AC.label,
          }}
        >
          {value}
        </Text>
      </View>
    </View>
  );
}
