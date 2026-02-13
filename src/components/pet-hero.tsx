import * as AC from "@bacons/apple-colors";
import { Image } from "expo-image";
import { View, Text } from "react-native";

const PET_IMAGE = require("../../.attachments/Gemini_Generated_Image_gbtn9xgbtn9xgbtn.png");

export default function PetHero() {
  return (
    <View style={{ alignItems: "center", gap: 16, paddingVertical: 8 }}>
      <View
        style={{
          width: 180,
          height: 180,
          borderRadius: 90,
          borderCurve: "continuous",
          overflow: "hidden",
          boxShadow: "0px 8px 24px rgba(0,0,0,0.15)",
        }}
      >
        <Image
          source={PET_IMAGE}
          style={{ width: 180, height: 180 }}
          contentFit="cover"
        />
      </View>
      <View style={{ alignItems: "center", gap: 4 }}>
        <Text
          selectable
          style={{
            fontSize: 28,
            fontWeight: "700",
            color: AC.label,
          }}
        >
          Cocoa
        </Text>
        <Text
          selectable
          style={{
            fontSize: 16,
            color: AC.secondaryLabel,
          }}
        >
          Labradoodle · 1 year old
        </Text>
      </View>
    </View>
  );
}
