import * as AC from "@bacons/apple-colors";
import { ScrollView, View } from "react-native";
import InfoCard from "@/components/info-card";
import PetHero from "@/components/pet-hero";
import SectionHeader from "@/components/section-header";
import TraitChip from "@/components/trait-chip";

const QUICK_STATS = [
  { icon: "scalemass", iconColor: AC.systemOrange as string, title: "Weight", value: "25 lbs" },
  { icon: "ruler", iconColor: AC.systemBlue as string, title: "Height", value: '16"' },
  { icon: "calendar", iconColor: AC.systemGreen as string, title: "Birthday", value: "Jan 2025" },
  { icon: "pawprint", iconColor: AC.systemPurple as string, title: "Color", value: "Chocolate" },
];

const TRAITS = [
  { emoji: "🎾", label: "Playful" },
  { emoji: "💤", label: "Loves Naps" },
  { emoji: "🦴", label: "Treat Lover" },
  { emoji: "🏊", label: "Swimmer" },
  { emoji: "🧸", label: "Cuddly" },
  { emoji: "🐕", label: "Friendly" },
];

export default function ProfileScreen() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={{ padding: 16, gap: 8 }}>
        <PetHero />

        <SectionHeader title="Quick Stats" />
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 10,
            paddingHorizontal: 16,
          }}
        >
          {QUICK_STATS.map((stat) => (
            <InfoCard key={stat.title} {...stat} />
          ))}
        </View>

        <SectionHeader title="Personality" />
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 8,
            paddingHorizontal: 16,
          }}
        >
          {TRAITS.map((trait) => (
            <TraitChip key={trait.label} {...trait} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
