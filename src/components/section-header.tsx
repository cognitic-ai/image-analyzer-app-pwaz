import * as AC from "@bacons/apple-colors";
import { Text } from "react-native";

export default function SectionHeader({ title }: { title: string }) {
  return (
    <Text
      style={{
        fontSize: 20,
        fontWeight: "700",
        color: AC.label,
        paddingHorizontal: 16,
        paddingTop: 24,
        paddingBottom: 8,
      }}
    >
      {title}
    </Text>
  );
}
