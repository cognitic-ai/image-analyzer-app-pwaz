import * as AC from "@bacons/apple-colors";
import { Image } from "expo-image";
import { ScrollView, View, Text, Pressable } from "react-native";

type CareItemProps = {
  sfIcon: string;
  emoji: string;
  title: string;
  subtitle: string;
  color: string;
  done?: boolean;
};

function CareItem({ sfIcon, emoji, title, subtitle, color, done }: CareItemProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        backgroundColor: AC.secondarySystemGroupedBackground,
        padding: 16,
        borderRadius: 16,
        borderCurve: "continuous",
      }}
    >
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          borderCurve: "continuous",
          backgroundColor: color + "20",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {process.env.EXPO_OS === "ios" ? (
          <Image
            source={`sf:${sfIcon}`}
            style={{ fontSize: 20, color, width: 24, height: 24 }}
          />
        ) : (
          <Text style={{ fontSize: 22 }}>{emoji}</Text>
        )}
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text
          selectable
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: AC.label,
            textDecorationLine: done ? "line-through" : "none",
            opacity: done ? 0.5 : 1,
          }}
        >
          {title}
        </Text>
        <Text
          selectable
          style={{
            fontSize: 13,
            color: AC.secondaryLabel,
          }}
        >
          {subtitle}
        </Text>
      </View>
      {done && (
        <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: AC.systemGreen as string, alignItems: "center", justifyContent: "center" }}>
          {process.env.EXPO_OS === "ios" ? (
            <Image source="sf:checkmark" style={{ fontSize: 14, color: "white", width: 16, height: 16 }} />
          ) : (
            <Text style={{ color: "white", fontWeight: "700", fontSize: 14 }}>✓</Text>
          )}
        </View>
      )}
    </View>
  );
}

type ScheduleItemProps = {
  sfIcon: string;
  emoji: string;
  title: string;
  date: string;
  color: string;
};

function ScheduleItem({ sfIcon, emoji, title, date, color }: ScheduleItemProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        backgroundColor: AC.secondarySystemGroupedBackground,
        padding: 16,
        borderRadius: 16,
        borderCurve: "continuous",
      }}
    >
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          borderCurve: "continuous",
          backgroundColor: color + "20",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {process.env.EXPO_OS === "ios" ? (
          <Image
            source={`sf:${sfIcon}`}
            style={{ fontSize: 20, color, width: 24, height: 24 }}
          />
        ) : (
          <Text style={{ fontSize: 22 }}>{emoji}</Text>
        )}
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text
          selectable
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: AC.label,
          }}
        >
          {title}
        </Text>
        <Text
          selectable
          style={{ fontSize: 13, color: AC.secondaryLabel }}
        >
          {date}
        </Text>
      </View>
      {process.env.EXPO_OS === "ios" ? (
        <Image
          source="sf:chevron.right"
          style={{ fontSize: 14, color: AC.tertiaryLabel as string, width: 10, height: 16 }}
        />
      ) : (
        <Text style={{ color: AC.tertiaryLabel, fontSize: 16 }}>›</Text>
      )}
    </View>
  );
}

export default function CareScreen() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={{ padding: 16, gap: 8 }}>
        {/* Today's tasks */}
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: AC.label,
            paddingTop: 8,
            paddingBottom: 4,
          }}
        >
          Today's Tasks
        </Text>
        <View style={{ gap: 8 }}>
          <CareItem
            sfIcon="drop.fill"
            emoji="💧"
            title="Fresh Water"
            subtitle="Refill water bowl"
            color={AC.systemBlue as string}
            done
          />
          <CareItem
            sfIcon="fork.knife"
            emoji="🍽️"
            title="Morning Meal"
            subtitle="1 cup kibble + supplement"
            color={AC.systemOrange as string}
            done
          />
          <CareItem
            sfIcon="figure.walk"
            emoji="🚶"
            title="Afternoon Walk"
            subtitle="30 min walk at the park"
            color={AC.systemGreen as string}
          />
          <CareItem
            sfIcon="comb.fill"
            emoji="🪮"
            title="Grooming"
            subtitle="Brush coat (every 2 days)"
            color={AC.systemPurple as string}
          />
          <CareItem
            sfIcon="fork.knife"
            emoji="🍽️"
            title="Evening Meal"
            subtitle="1 cup kibble + salmon oil"
            color={AC.systemOrange as string}
          />
        </View>

        {/* Upcoming */}
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: AC.label,
            paddingTop: 24,
            paddingBottom: 4,
          }}
        >
          Upcoming
        </Text>
        <View style={{ gap: 8 }}>
          <ScheduleItem
            sfIcon="cross.case.fill"
            emoji="🏥"
            title="Vet Checkup"
            date="Mar 15, 2026"
            color={AC.systemRed as string}
          />
          <ScheduleItem
            sfIcon="scissors"
            emoji="✂️"
            title="Grooming Appointment"
            date="Mar 22, 2026"
            color={AC.systemPink as string}
          />
          <ScheduleItem
            sfIcon="syringe.fill"
            emoji="💉"
            title="Vaccination Booster"
            date="Apr 10, 2026"
            color={AC.systemTeal as string}
          />
        </View>
      </View>
    </ScrollView>
  );
}
