export type DemoLine = {
  id: string;
  speaker: "agent" | "customer";
  text: string;
};

export const DEMO_TITLE = "Dharma Dhaba – Table & Order";

export const DEMO_SCRIPT: DemoLine[] = [
  { id: "01", speaker: "agent", text: "Namaste! Dharma Dhaba me aapka swagat hai. Main aapki kaise madad kar sakti hoon?" },
  { id: "02", speaker: "customer", text: "Hello, mujhe aaj raat ke liye ek table book karni hai." },
  { id: "03", speaker: "agent", text: "Ji bilkul. Kitne log aayenge, aur kis time tak aana chahenge?" },
  { id: "04", speaker: "customer", text: "Hum chaar log honge, raat ke saade aath baje tak aa jayenge." },
  { id: "05", speaker: "agent", text: "Theek hai, chaar logon ke liye saade aath baje ki table available hai. Booking kis naam se karun?" },
  { id: "06", speaker: "customer", text: "Rohit Sharma ke naam se kar dijiye." },
  { id: "07", speaker: "agent", text: "Done, Rohit ji. Kya aap abhi khaana pre-order karna chahenge, taaki table pe aate hi serve ho jaye?" },
  { id: "08", speaker: "customer", text: "Haan, ek dal makhani, ek paneer butter masala, aur chaar butter naan laga dijiye." },
  { id: "09", speaker: "agent", text: "Note kar liya. Ek dal makhani, ek paneer butter masala aur chaar butter naan. Spice level medium rakhun ya tez?" },
  { id: "10", speaker: "customer", text: "Medium theek rahega. Aur haan, ek jeera rice bhi add kar dijiye." },
  { id: "11", speaker: "agent", text: "Ji, jeera rice add ho gaya. Total teen sau assi rupaye banta hai. Rohit ji, aaj raat saade aath baje, chaar logon ki table, order ke saath confirm hai." },
  { id: "12", speaker: "customer", text: "Perfect, bahut shukriya!" },
  { id: "13", speaker: "agent", text: "Aapka bhi shukriya. Dharma Dhaba me milte hain. Namaste!" },
];