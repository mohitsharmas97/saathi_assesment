
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";

// Official Saathi assignment colour palette
const C = {
  bg: "#FFF8F0",
  header: "#FFFBF4",
  paper: "#FFFFFF",
  ink: "#2C1810",
  muted: "#5C4A3C",
  maroon: "#7B1F1F",
  primary: "#9B2C2C",
  maroonDark: "#5F1717",
  saffron: "#B85F00",
  saffronPale: "#FFF0DC",
  green: "#27500A",
  greenPale: "#E8F3E0",
  border: "#FFD9A8",
  line: "#F5E6C8",
  soft: "#FFF0DC"
};

const reasons = [
  "Jupiter's supportive influence improves opportunities for growth and learning.",
  "A favourable period for building stable income through consistent effort.",
  "Avoid impulsive spending and focus on long-term financial planning."
];

const remedies = [
  {
    id: "r1",
    title: "Offer water to the Sun every morning",
    detail: "A simple daily practice to begin your day with focus."
  },
  {
    id: "r2",
    title: "Chant 'Om Gurave Namah' 108 times on Thursday",
    detail: "Set aside a quiet few minutes for this practice."
  },
  {
    id: "r3",
    title: "Donate yellow food items on Thursday",
    detail: "Offer help to someone in need, within your means."
  }
];

export default function AskKundaliScreen() {
  const [whyOpen, setWhyOpen] = useState(false);
  const [added, setAdded] = useState<string[]>([]);
  const [question, setQuestion] = useState(
    "When will my financial situation improve?"
  );
  const [feedback, setFeedback] = useState(
    "Your personalised guidance is ready."
  );
  const [showDetails, setShowDetails] = useState(false);
  const [verseOpen, setVerseOpen] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [helpful, setHelpful] = useState(false);
  const [activeTab, setActiveTab] = useState("Ask");
  const [showHistory, setShowHistory] = useState(false);
  const [showWallet, setShowWallet] = useState(false);

  const completedCount = added.length;

  const submitQuestion = () => {
    const clean = question.trim();

    if (!clean) {
      setFeedback("Please type a question before tapping Ask.");
      return;
    }

    setFeedback(
      `Question saved locally: "${clean}". This demo displays the sample Kundali answer below.`
    );
  };

  const toggleRemedy = (id: string) => {
    setAdded(current =>
      current.includes(id)
        ? current.filter(x => x !== id)
        : [...current, id]
    );

    setFeedback(
      added.includes(id)
        ? "Saadhna removed from your list."
        : "Added to your Saadhna list."
    );
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message:
          "Saathi Kundali guidance: A favourable period for building stable income through consistent effort."
      });

      setFeedback("Share option opened.");
    } catch {
      setFeedback("Sharing is not available on this device.");
    }
  };

  const handleCopy = async () => {
    try {
      await Clipboard.setStringAsync(
        "A favourable period for building stable income through consistent effort. Focus on steady planning and disciplined savings."
      );

      setFeedback("Answer copied to clipboard.");
    } catch {
      setFeedback("Unable to copy the answer.");
    }
  };

  const Button = ({
    label,
    onPress,
    filled = false,
    small = false,
    icon
  }: {
    label: string;
    onPress: () => void;
    filled?: boolean;
    small?: boolean;
    icon?: keyof typeof Ionicons.glyphMap;
  }) => (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        filled && styles.buttonFilled,
        small && styles.buttonSmall,
        pressed && styles.pressed
      ]}
    >
      {icon ? (
        <Ionicons
          name={icon}
          size={15}
          color={filled ? "#FFFFFF" : C.maroon}
        />
      ) : null}

      <Text
        style={[
          styles.buttonText,
          filled && styles.buttonTextFilled,
          small && styles.buttonTextSmall
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>ॐ</Text>
            </View>

            <View>
              <Text style={styles.brand}>saathi</Text>
              <Text style={styles.tagline}>
                YOUR GUIDING COMPANION
              </Text>
            </View>
          </View>

          <View style={styles.headerActions}>
            <Pressable
              onPress={() => {
                setShowHistory(v => !v);
                setShowWallet(false);
                setFeedback("Your recent questions are shown below.");
              }}
              style={styles.headerPill}
            >
              <Ionicons
                name="time-outline"
                size={16}
                color={C.maroon}
              />
              <Text style={styles.pillText}>History</Text>
            </Pressable>

            <Pressable
              onPress={() => {
                setShowWallet(v => !v);
                setShowHistory(false);
                setFeedback(
                  "You have 12 guidance coins in this demo."
                );
              }}
              style={styles.coinPill}
            >
              <Ionicons
                name="wallet-outline"
                size={15}
                color={C.saffron}
              />
              <Text style={styles.coinText}>12</Text>
            </Pressable>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* GREETING */}
          <View style={styles.greeting}>
            <Text style={styles.eyebrow}>
              YOUR KUNDALI INSIGHT
            </Text>

            <Text style={styles.heading}>
              A little clarity,{"\n"}one question at a time.
            </Text>

            <Text style={styles.subheading}>
              Ask what’s on your mind. Find a thoughtful path forward.
            </Text>
          </View>

          {/* HISTORY */}
          {showHistory && (
            <View style={styles.infoPanel}>
              <Text style={styles.panelTitle}>Recent questions</Text>
              <Text style={styles.panelText}>
                • When will my financial situation improve?
              </Text>
              <Text style={styles.panelText}>
                • Is this a good time for career growth?
              </Text>
            </View>
          )}

          {/* WALLET */}
          {showWallet && (
            <View style={styles.infoPanel}>
              <Text style={styles.panelTitle}>
                Your Saathi wallet
              </Text>
              <Text style={styles.panelText}>
                12 guidance coins available in this local demo.
              </Text>
            </View>
          )}

          {/* QUESTION CARD */}
          <View style={styles.questionCard}>
            <View style={styles.questionTop}>
              <Text style={styles.questionLabel}>
                YOUR QUESTION
              </Text>

              <View style={styles.liveDot} />

              <Text style={styles.liveText}>READY TO ASK</Text>
            </View>

            <Text style={styles.questionText}>{question}</Text>
          </View>

          {/* ANSWER CARD */}
          <View style={styles.answerCard}>
            <View style={styles.answerTop}>
              <View style={styles.successBadge}>
                <Ionicons
                  name="sparkles"
                  size={13}
                  color={C.green}
                />
                <Text style={styles.successText}>
                  KUNDALI INSIGHT
                </Text>
              </View>

              <Text style={styles.confidence}>
                ● Favourable period
              </Text>
            </View>

            <Text style={styles.verdict}>
              Your financial outlook is improving
            </Text>

            <Text style={styles.bestTime}>
              BEST PERIOD · August – November 2027
            </Text>

            <Text style={styles.answerSummary}>
              The coming period supports steady financial progress.
              Focus on consistency, thoughtful decisions, and
              opportunities that build long-term stability.
            </Text>

            {/* WHY SECTION */}
            <Pressable
              onPress={() => {
                setWhyOpen(v => !v);
                setFeedback(
                  whyOpen
                    ? "Reasons hidden."
                    : "Here are the three reasons behind this insight."
                );
              }}
              style={styles.whyButton}
            >
              <Text style={styles.whyText}>
                {whyOpen ? "Hide reasons" : "Why this insight?"}
              </Text>

              <Ionicons
                name={whyOpen ? "chevron-up" : "chevron-down"}
                size={17}
                color={C.maroon}
              />
            </Pressable>

            {whyOpen && (
              <View style={styles.reasonList}>
                {reasons.map((item, i) => (
                  <View key={i} style={styles.reasonRow}>
                    <Text style={styles.reasonNumber}>
                      {`0${i + 1}`}
                    </Text>

                    <Text style={styles.reasonText}>
                      {item}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            <View style={styles.sectionDivider} />

            {/* SAADHNA */}
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Your Saadhna
                </Text>

                <Text style={styles.sectionHint}>
                  {completedCount} of 3 practices added
                </Text>
              </View>

              <View style={styles.countBadge}>
                <Text style={styles.countText}>
                  {completedCount}/3
                </Text>
              </View>
            </View>

            {remedies.map((item, i) => {
              const isAdded = added.includes(item.id);

              return (
                <View key={item.id} style={styles.remedyRow}>
                  <View style={styles.remedyIcon}>
                    <Ionicons
                      name={
                        i === 0
                          ? "sunny-outline"
                          : i === 1
                          ? "flower-outline"
                          : "heart-outline"
                      }
                      size={19}
                      color={C.saffron}
                    />
                  </View>

                  <View style={styles.remedyCopy}>
                    <Text style={styles.remedyTitle}>
                      {item.title}
                    </Text>

                    <Text style={styles.remedyDetail}>
                      {item.detail}
                    </Text>
                  </View>

                  <Pressable
                    onPress={() => toggleRemedy(item.id)}
                    style={[
                      styles.addButton,
                      isAdded && styles.addedButton
                    ]}
                  >
                    <Ionicons
                      name={isAdded ? "checkmark" : "add"}
                      size={15}
                      color={isAdded ? C.green : C.maroon}
                    />

                    <Text
                      style={[
                        styles.addText,
                        isAdded && styles.addedText
                      ]}
                    >
                      {isAdded ? "Added" : "Add"}
                    </Text>
                  </Pressable>
                </View>
              );
            })}

            <View style={styles.sectionDivider} />

            {/* BHAGAVAD GITA VERSE */}
            <View style={styles.verseBox}>
              <View style={styles.verseIcon}>
                <Text style={styles.verseOm}>ॐ</Text>
              </View>

              <View style={styles.verseCopy}>
                <Text style={styles.verseLabel}>
                  A VERSE TO REFLECT ON
                </Text>

                <Text style={styles.sanskrit}>
                  कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।
                </Text>

                <Text style={styles.verseMeta}>
                  Bhagavad Gita · 2.47
                </Text>
              </View>

              <Button
                label={verseOpen ? "Close" : "Read"}
                small
                onPress={() => setVerseOpen(v => !v)}
              />
            </View>

            {verseOpen && (
              <View style={styles.verseMeaning}>
                <Text style={styles.verseMeaningText}>
                  You have the right to perform your actions, but
                  not to the fruits of those actions. Focus on
                  sincere effort rather than worrying about the
                  outcome.
                </Text>
              </View>
            )}

            {/* DETAILED ANSWER */}
            <Button
              label={
                showDetails
                  ? "Hide detailed answer"
                  : "View detailed answer"
              }
              onPress={() => {
                setShowDetails(v => !v);
                setFeedback(
                  showDetails
                    ? "Detailed guidance hidden."
                    : "Detailed guidance expanded."
                );
              }}
            />

            {showDetails && (
              <View style={styles.detailsBox}>
                <Text style={styles.detailsTitle}>
                  A practical way forward
                </Text>

                <Text style={styles.detailsText}>
                  Review your monthly expenses, build a small
                  emergency reserve, and evaluate new opportunities
                  carefully. Treat this reading as reflective
                  guidance, not a guarantee of financial outcomes.
                </Text>
              </View>
            )}

            {/* ACTION BUTTONS */}
            <View style={styles.actionRow}>
              <Pressable
                onPress={handleShare}
                style={styles.action}
              >
                <Ionicons
                  name="share-social-outline"
                  size={18}
                  color={C.maroon}
                />
                <Text style={styles.actionText}>Share</Text>
              </Pressable>

              <Pressable
                onPress={handleCopy}
                style={styles.action}
              >
                <Ionicons
                  name="copy-outline"
                  size={18}
                  color={C.maroon}
                />
                <Text style={styles.actionText}>Copy</Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  setBookmarked(v => !v);
                  setFeedback(
                    bookmarked
                      ? "Bookmark removed."
                      : "Answer bookmarked."
                  );
                }}
                style={styles.action}
              >
                <Ionicons
                  name={
                    bookmarked
                      ? "bookmark"
                      : "bookmark-outline"
                  }
                  size={18}
                  color={C.maroon}
                />
                <Text style={styles.actionText}>
                  {bookmarked ? "Saved" : "Save"}
                </Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  setHelpful(v => !v);
                  setFeedback(
                    helpful
                      ? "Feedback removed."
                      : "Thanks for your feedback!"
                  );
                }}
                style={styles.action}
              >
                <Ionicons
                  name={
                    helpful
                      ? "thumbs-up"
                      : "thumbs-up-outline"
                  }
                  size={18}
                  color={C.maroon}
                />
                <Text style={styles.actionText}>
                  {helpful ? "Helpful" : "Useful?"}
                </Text>
              </Pressable>
            </View>
          </View>

          {/* FOLLOW UP */}
          <View style={styles.followUp}>
            <Text style={styles.followLabel}>
              YOU CAN ALSO ASK
            </Text>

            <Pressable
              onPress={() => {
                setQuestion(
                  "Which months are strongest for my finances?"
                );
                setFeedback(
                  "Follow-up question added to the input below."
                );
              }}
              style={styles.followChip}
            >
              <Text style={styles.followChipText}>
                Which months are strongest for me?
              </Text>

              <Ionicons
                name="arrow-up-circle"
                size={18}
                color={C.saffron}
              />
            </Pressable>
          </View>

          {/* FEEDBACK */}
          <View style={styles.feedback}>
            <Ionicons
              name="information-circle-outline"
              size={15}
              color={C.green}
            />

            <Text style={styles.feedbackText}>{feedback}</Text>
          </View>
        </ScrollView>

        {/* BOTTOM INPUT */}
        <View style={styles.inputDock}>
          <TextInput
            value={question}
            onChangeText={setQuestion}
            placeholder="Ask your Kundali question..."
            placeholderTextColor={C.muted}
            style={styles.input}
            multiline
            returnKeyType="done"
          />

          <Pressable
            onPress={submitQuestion}
            style={({ pressed }) => [
              styles.askButton,
              pressed && styles.pressed
            ]}
          >
            <Text style={styles.askText}>Ask</Text>

            <Ionicons
              name="arrow-forward"
              size={17}
              color="#FFFFFF"
            />
          </Pressable>
        </View>

        {/* BOTTOM NAVIGATION */}
        <View style={styles.bottomNav}>
          {(["Home", "Ask", "Saadhna", "Profile"] as const).map(
            tab => (
              <Pressable
                key={tab}
                onPress={() => {
                  setActiveTab(tab);
                  setFeedback(
                    `${tab} tab selected. This single-screen assignment demo keeps you on the Ask screen.`
                  );
                }}
                style={styles.navItem}
              >
                <Ionicons
                  name={
                    tab === "Home"
                      ? "home-outline"
                      : tab === "Ask"
                      ? "chatbubble-ellipses"
                      : tab === "Saadhna"
                      ? "leaf-outline"
                      : "person-outline"
                  }
                  size={19}
                  color={
                    activeTab === tab ? C.maroon : C.muted
                  }
                />

                <Text
                  style={[
                    styles.navText,
                    activeTab === tab && styles.navTextActive
                  ]}
                >
                  {tab}
                </Text>
              </Pressable>
            )
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// STYLES
const styles = StyleSheet.create({
  flex: {
    flex: 1
  },

  safe: {
    flex: 1,
    backgroundColor: C.bg
  },

  header: {
    backgroundColor: C.header,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: C.line
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9
  },

  logo: {
    width: 39,
    height: 39,
    borderRadius: 14,
    backgroundColor: C.saffronPale,
    alignItems: "center",
    justifyContent: "center"
  },

  logoText: {
    color: C.maroon,
    fontSize: 22
  },

  brand: {
    color: C.maroon,
    fontSize: 21,
    fontWeight: "800",
    letterSpacing: -0.8
  },

  tagline: {
    color: C.muted,
    fontSize: 8,
    letterSpacing: 1.5,
    fontWeight: "700",
    marginTop: -1
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },

  headerPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: C.paper
  },

  pillText: {
    color: C.maroon,
    fontSize: 11,
    fontWeight: "700"
  },

  coinPill: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    backgroundColor: C.saffronPale,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 18
  },

  coinText: {
    color: C.maroon,
    fontWeight: "800",
    fontSize: 12
  },

  content: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 22
  },

  greeting: {
    marginBottom: 17
  },

  eyebrow: {
    color: C.saffron,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.7,
    marginBottom: 7
  },

  heading: {
    color: C.ink,
    fontSize: 28,
    lineHeight: 32,
    fontWeight: "800",
    letterSpacing: -0.8
  },

  subheading: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 7
  },

  questionCard: {
    backgroundColor: C.maroon,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    overflow: "hidden"
  },

  questionTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 9
  },

  questionLabel: {
    color: "#F7D8B8",
    fontSize: 9,
    letterSpacing: 1.3,
    fontWeight: "800"
  },

  liveDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#A7D3B1",
    marginLeft: 4
  },

  liveText: {
    color: "#D6E9D9",
    fontSize: 8,
    letterSpacing: 1,
    fontWeight: "700"
  },

  questionText: {
    color: "#FFFFFF",
    fontSize: 17,
    lineHeight: 24,
    fontWeight: "700"
  },

  answerCard: {
    backgroundColor: C.paper,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: C.border,
    shadowColor: "#6E3C26",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 5
    },
    elevation: 2
  },

  answerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    flexWrap: "wrap",
    gap: 6
  },

  successBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: C.greenPale,
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 6
  },

  successText: {
    color: C.green,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.8
  },

  confidence: {
    color: C.green,
    fontSize: 9,
    fontWeight: "700"
  },

  verdict: {
    color: C.maroon,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: "800",
    letterSpacing: -0.4
  },

  bestTime: {
    color: C.saffron,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
    marginTop: 9
  },

  answerSummary: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10
  },

  whyButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 13,
    marginTop: 5
  },

  whyText: {
    color: C.maroon,
    fontSize: 12,
    fontWeight: "800"
  },

  reasonList: {
    backgroundColor: C.soft,
    borderRadius: 13,
    padding: 11,
    gap: 10,
    marginBottom: 8
  },

  reasonRow: {
    flexDirection: "row",
    gap: 9,
    alignItems: "flex-start"
  },

  reasonNumber: {
    color: C.saffron,
    fontSize: 10,
    fontWeight: "900",
    paddingTop: 2
  },

  reasonText: {
    color: C.ink,
    fontSize: 11,
    lineHeight: 17,
    flex: 1
  },

  sectionDivider: {
    height: 1,
    backgroundColor: C.line,
    marginVertical: 14
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 9
  },

  sectionTitle: {
    color: C.ink,
    fontSize: 15,
    fontWeight: "800"
  },

  sectionHint: {
    color: C.muted,
    fontSize: 10,
    marginTop: 3
  },

  countBadge: {
    backgroundColor: C.saffronPale,
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 5
  },

  countText: {
    color: C.maroon,
    fontSize: 10,
    fontWeight: "800"
  },

  remedyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: C.line
  },

  remedyIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: C.saffronPale,
    alignItems: "center",
    justifyContent: "center"
  },

  remedyCopy: {
    flex: 1
  },

  remedyTitle: {
    color: C.ink,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "700"
  },

  remedyDetail: {
    color: C.muted,
    fontSize: 9,
    lineHeight: 13,
    marginTop: 3
  },

  addButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 7
  },

  addedButton: {
    backgroundColor: C.greenPale,
    borderColor: "#C9DDBF"
  },

  addText: {
    color: C.maroon,
    fontSize: 9,
    fontWeight: "800"
  },

  addedText: {
    color: C.green
  },

  verseBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9
  },

  verseIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: C.saffronPale,
    alignItems: "center",
    justifyContent: "center"
  },

  verseOm: {
    color: C.maroon,
    fontSize: 20
  },

  verseCopy: {
    flex: 1
  },

  verseLabel: {
    color: C.saffron,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1
  },

  sanskrit: {
    color: C.maroon,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 3
  },

  verseMeta: {
    color: C.muted,
    fontSize: 9,
    marginTop: 1
  },

  verseMeaning: {
    marginTop: 10,
    backgroundColor: C.soft,
    padding: 11,
    borderRadius: 12
  },

  verseMeaningText: {
    color: C.ink,
    fontSize: 11,
    lineHeight: 17
  },

  button: {
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 13,
    minHeight: 42,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 13,
    backgroundColor: C.paper
  },

  buttonFilled: {
    backgroundColor: C.primary,
    borderColor: C.primary
  },

  buttonSmall: {
    minHeight: 31,
    marginTop: 0,
    borderRadius: 10,
    paddingHorizontal: 10
  },

  buttonText: {
    color: C.maroon,
    fontSize: 11,
    fontWeight: "800"
  },

  buttonTextFilled: {
    color: "#FFFFFF"
  },

  buttonTextSmall: {
    fontSize: 9
  },

  pressed: {
    opacity: 0.68,
    transform: [{ scale: 0.985 }]
  },

  detailsBox: {
    marginTop: 10,
    padding: 12,
    borderRadius: 12,
    backgroundColor: C.soft
  },

  detailsTitle: {
    color: C.maroon,
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 5
  },

  detailsText: {
    color: C.ink,
    fontSize: 11,
    lineHeight: 17
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: C.line
  },

  action: {
    alignItems: "center",
    gap: 5,
    minWidth: 52,
    paddingVertical: 4
  },

  actionText: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "700"
  },

  followUp: {
    marginTop: 16,
    marginBottom: 9
  },

  followLabel: {
    color: C.muted,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.3,
    marginBottom: 8
  },

  followChip: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    backgroundColor: C.saffronPale,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.border
  },

  followChipText: {
    color: C.maroon,
    fontSize: 10,
    fontWeight: "700"
  },

  feedback: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    backgroundColor: C.greenPale,
    padding: 10,
    borderRadius: 11,
    marginBottom: 8
  },

  feedbackText: {
    color: C.green,
    fontSize: 10,
    lineHeight: 15,
    flex: 1
  },

  inputDock: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: C.header,
    borderTopWidth: 1,
    borderTopColor: C.line,
    paddingHorizontal: 15,
    paddingVertical: 9
  },

  input: {
    flex: 1,
    minHeight: 42,
    maxHeight: 82,
    borderRadius: 14,
    backgroundColor: C.paper,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: C.ink,
    fontSize: 11
  },

  askButton: {
    minHeight: 42,
    borderRadius: 14,
    paddingHorizontal: 15,
    backgroundColor: C.primary,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    justifyContent: "center"
  },

  askText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800"
  },

  bottomNav: {
    height: 55,
    backgroundColor: C.header,
    borderTopWidth: 1,
    borderTopColor: C.line,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center"
  },

  navItem: {
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    flex: 1
  },

  navText: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "600"
  },

  navTextActive: {
    color: C.maroon,
    fontWeight: "900"
  },

  infoPanel: {
    backgroundColor: C.paper,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 13,
    padding: 12,
    marginBottom: 12,
    gap: 5
  },

  panelTitle: {
    color: C.maroon,
    fontSize: 12,
    fontWeight: "800"
  },

  panelText: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16
  }
});
