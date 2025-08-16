import { Collapsible } from "@/components/Collapsible";
import { ExternalLink } from "@/components/ExternalLink";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { StyleSheet } from "react-native";

export default function TabTest() {
    return(
        <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">TEST</ThemedText>
      </ThemedView>
      <ThemedText>This page is a test</ThemedText>
      <Collapsible title="File-based routing">
        <ThemedText>
          This app has three screens:{' '}
          <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText>{', '}
          <ThemedText type="defaultSemiBold">app/(tabs)/explore.tsx</ThemedText> and {' '}
          <ThemedText type="defaultSemiBold">app/(tabs)/test.tsx</ThemedText>
        </ThemedText>
        <ThemedText>
          The layout file in <ThemedText type="defaultSemiBold">app/(tabs)/_layout.tsx</ThemedText>{' '}
          sets up the tab navigator.
        </ThemedText>
        <ExternalLink href="https://docs.expo.dev/router/introduction">
          <ThemedText type="link">Learn more</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="What i'll try with this app">
        <ThemedText>
          Create an app from scratch and learn more about react native{' '}
        </ThemedText>
      </Collapsible>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">
            Créer un jeu vidéo sur mobile
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
    )
}
const styles = StyleSheet.create({
    headerImage: {
        color: '#808080',
        bottom: -90,
        left: -35,
        position: 'absolute',
      },
      titleContainer: {
        flexDirection: 'row',
        gap: 8,
      },
})
  