import * as AC from "@bacons/apple-colors";
import { Image } from "expo-image";
import { ScrollView, View, Text, useWindowDimensions } from "react-native";

const PET_IMAGE = require("../../../.attachments/Gemini_Generated_Image_gbtn9xgbtn9xgbtn.png");

const MOMENTS = [
  { id: 1, caption: "First day home", date: "Jan 15, 2025" },
  { id: 2, caption: "Park adventure", date: "Feb 3, 2025" },
  { id: 3, caption: "Bath time!", date: "Feb 20, 2025" },
  { id: 4, caption: "Nap time", date: "Mar 8, 2025" },
  { id: 5, caption: "Playing fetch", date: "Mar 22, 2025" },
  { id: 6, caption: "Best friends", date: "Apr 5, 2025" },
];

export default function GalleryScreen() {
  const { width } = useWindowDimensions();
  const padding = 16;
  const gap = 10;
  const columns = width > 500 ? 3 : 2;
  const tileSize = (width - padding * 2 - gap * (columns - 1)) / columns;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={{ padding, gap }}>
        {/* Featured photo */}
        <View
          style={{
            borderRadius: 20,
            borderCurve: "continuous",
            overflow: "hidden",
            boxShadow: "0px 6px 20px rgba(0,0,0,0.12)",
          }}
        >
          <Image
            source={PET_IMAGE}
            style={{ width: "100%", height: 280 }}
            contentFit="cover"
          />
          <View
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: 16,
              experimental_backgroundImage:
                "linear-gradient(transparent, rgba(0,0,0,0.6))",
            }}
          >
            <Text
              style={{
                color: "white",
                fontSize: 18,
                fontWeight: "700",
              }}
            >
              Featured Photo
            </Text>
            <Text
              style={{
                color: "rgba(255,255,255,0.8)",
                fontSize: 14,
                marginTop: 2,
              }}
            >
              Cocoa looking adorable as always
            </Text>
          </View>
        </View>

        {/* Moments grid */}
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: AC.label,
            paddingTop: 16,
            paddingBottom: 4,
          }}
        >
          Moments
        </Text>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap,
          }}
        >
          {MOMENTS.map((moment) => (
            <View
              key={moment.id}
              style={{
                width: tileSize,
                borderRadius: 16,
                borderCurve: "continuous",
                overflow: "hidden",
                backgroundColor: AC.secondarySystemGroupedBackground,
              }}
            >
              <Image
                source={PET_IMAGE}
                style={{ width: tileSize, height: tileSize }}
                contentFit="cover"
              />
              <View style={{ padding: 10, gap: 2 }}>
                <Text
                  selectable
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: AC.label,
                  }}
                >
                  {moment.caption}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: AC.tertiaryLabel,
                  }}
                >
                  {moment.date}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
