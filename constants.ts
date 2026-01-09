
import { Player, Participant } from './types';

export const PARTICIPANT_NAMES = [
  "DANISH", 
  "AADIL", 
  "IBRAHIM", 
  "SHAKEEL", 
  "SUJATH", 
  "ASMATH", 
  "ASHOK", 
  "MUSTAFA", 
  "AATHIF", 
  "VIJAY"
];

export const INITIAL_BUDGET = 7000;
export const BASE_PRICE = 50;

const rawPlayerData: { team: string; players: { name: string; role: string }[] }[] = [
  {
    team: "CSK",
    players: [
      { name: "Ruturaj Gaikwad", role: "Batter" }, { name: "Dewald Brevis", role: "Batter" },
      { name: "MS Dhoni", role: "Batter" }, { name: "Kartik Sharma", role: "Batter" },
      { name: "Sarfaraz Khan", role: "Batter" }, { name: "Urvil Patel", role: "Batter" },
      { name: "Sanju Samson", role: "Batter" }, { name: "Matthew Short", role: "Batter" },
      { name: "Aman Khan", role: "Allrounder" }, { name: "Shivam Dube", role: "Allrounder" },
      { name: "Zak Foulkes", role: "Allrounder" }, { name: "Ramakrishna Ghosh", role: "Allrounder" },
      { name: "Shreyas Gopal", role: "Allrounder" }, { name: "Ayush Mhatre", role: "Allrounder" },
      { name: "Jamie Overton", role: "Allrounder" }, { name: "Prashant Veer", role: "Allrounder" },
      { name: "Khaleel Ahmed", role: "Bowler" }, { name: "Rahul Chahar", role: "Bowler" },
      { name: "Nathan Ellis", role: "Bowler" }, { name: "Gurjapneet Singh", role: "Bowler" },
      { name: "Matt Henry", role: "Bowler" }, { name: "Akeal Hosein", role: "Bowler" },
      { name: "Anshul Kamboj", role: "Bowler" }, { name: "Mukesh Choudhary", role: "Bowler" },
      { name: "Noor Ahmad", role: "Bowler" }
    ]
  },
  {
    team: "MI",
    players: [
      { name: "Quinton de Kock", role: "Batter" }, { name: "Danish Malewar", role: "Batter" },
      { name: "Robin Minz", role: "Wicketkeeper" }, { name: "Naman Dhir", role: "Batter" },
      { name: "Ryan Rickelton", role: "Batter" }, { name: "Sherfane Rutherford", role: "Batter" },
      { name: "Rohit Sharma", role: "Batter" }, { name: "Suryakumar Yadav", role: "Batter" },
      { name: "Hardik Pandya", role: "Allrounder" }, { name: "Atharva Ankolekar", role: "Allrounder" },
      { name: "Raj Bawa", role: "Allrounder" }, { name: "Corbin Bosch", role: "Allrounder" },
      { name: "Will Jacks", role: "Batting Allrounder" }, { name: "Mayank Rawat", role: "Allrounder" },
      { name: "Mitchell Santner", role: "Allrounder" }, { name: "Tilak Varma", role: "Allrounder" },
      { name: "Ashwani Kumar", role: "Bowler" }, { name: "Trent Boult", role: "Bowler" },
      { name: "Jasprit Bumrah", role: "Bowler" }, { name: "Deepak Chahar", role: "Bowler" },
      { name: "AM Ghazanfar", role: "Bowler" }, { name: "Mayank Markande", role: "Bowler" },
      { name: "Mohd Izhar", role: "Bowler" }, { name: "Raghu Sharma", role: "Bowler" },
      { name: "Shardul Thakur", role: "Bowler" }
    ]
  },
  {
    team: "DC",
    players: [
      { name: "Abishek Porel", role: "Batter" }, { name: "Ben Duckett", role: "Batter" },
      { name: "David Miller", role: "Batter" }, { name: "Karun Nair", role: "Batter" },
      { name: "Pathum Nissanka", role: "Batter" }, { name: "Sahil Parakh", role: "Batter" },
      { name: "KL Rahul", role: "Batter" }, { name: "Nitish Rana", role: "Batter" },
      { name: "Sameer Rizvi", role: "Batter" }, { name: "Prithvi Shaw", role: "Batter" },
      { name: "Tristan Stubbs", role: "Batter" }, { name: "Axar Patel", role: "Allrounder" },
      { name: "Ajay Mandal", role: "Allrounder" }, { name: "Ashutosh Sharma", role: "Allrounder" },
      { name: "Madhav Tiwari", role: "Allrounder" }, { name: "Auqib Nabi", role: "Bowler" },
      { name: "Dushmantha Chameera", role: "Bowler" }, { name: "Kyle Jamieson", role: "Bowler" },
      { name: "Kuldeep Yadav", role: "Bowler" }, { name: "Mukesh Kumar", role: "Bowler" },
      { name: "T Natarajan", role: "Bowler" }, { name: "Lungi Ngidi", role: "Bowler" },
      { name: "Vipraj Nigam", role: "Bowler" }, { name: "Mitchell Starc", role: "Bowler" },
      { name: "Tripurana Vijay", role: "Bowler" }
    ]
  },
  {
    team: "GT",
    players: [
      { name: "Shubman Gill", role: "Batter" }, { name: "Anuj Rawat", role: "Batter" },
      { name: "Tom Banton", role: "Batter" }, { name: "Jos Buttler", role: "Batter" },
      { name: "Kumar Kushagra", role: "Batter" }, { name: "Sai Sudharsan", role: "Batter" },
      { name: "Shahrukh Khan", role: "Batter" }, { name: "Jason Holder", role: "Allrounder" },
      { name: "Glenn Phillips", role: "Allrounder" }, { name: "Rashid Khan", role: "Allrounder" },
      { name: "Nishant Sindhu", role: "Allrounder" }, { name: "Manav Suthar", role: "Allrounder" },
      { name: "Rahul Tewatia", role: "Allrounder" }, { name: "Washington Sundar", role: "Allrounder" },
      { name: "Arshad Khan", role: "Bowler" }, { name: "Ashok Sharma", role: "Bowler" },
      { name: "Gurnoor Brar", role: "Bowler" }, { name: "Mohammed Siraj", role: "Bowler" },
      { name: "Prasidh Krishna", role: "Bowler" }, { name: "Prithvi Raj", role: "Bowler" },
      { name: "Kagiso Rabada", role: "Bowler" }, { name: "Sai Kishore", role: "Bowler" },
      { name: "Ishant Sharma", role: "Bowler" }, { name: "Luke Wood", role: "Bowler" },
      { name: "Jayant Yadav", role: "Bowler" }
    ]
  },
  {
    team: "KKR",
    players: [
      { name: "Ajinkya Rahane", role: "Batter" }, { name: "Finn Allen", role: "Batter" },
      { name: "Tejasvi Dahiya", role: "Batter" }, { name: "Manish Pandey", role: "Batter" },
      { name: "Rovman Powell", role: "Batter" }, { name: "Angkrish Raghuvanshi", role: "Batter" },
      { name: "Ramandeep Singh", role: "Batter" }, { name: "Sarthak Ranjan", role: "Batter" },
      { name: "Tim Seifert", role: "Batter" }, { name: "Rinku Singh", role: "Batter" },
      { name: "Rahul Tripathi", role: "Batter" }, { name: "Daksh Kamra", role: "Allrounder" },
      { name: "Cameron Green", role: "Allrounder" }, { name: "Sunil Narine", role: "Allrounder" },
      { name: "Rachin Ravindra", role: "Allrounder" }, { name: "Anukul Roy", role: "Allrounder" },
      { name: "Akash Deep", role: "Bowler" }, { name: "Vaibhav Arora", role: "Bowler" },
      { name: "Harshit Rana", role: "Bowler" }, { name: "Kartik Tyagi", role: "Bowler" },
      { name: "Matheesha Pathirana", role: "Bowler" }, { name: "Prashant Solanki", role: "Bowler" },
      { name: "Umran Malik", role: "Bowler" }, { name: "Varun Chakravarthy", role: "Bowler" },
      { name: "Mustafizur Rahman", role: "Bowler" }
    ]
  },
  {
    team: "RCB",
    players: [
      { name: "Rajat Patidar", role: "Batter" }, { name: "Jordan Cox", role: "Batter" },
      { name: "Tim David", role: "Batter" }, { name: "Virat Kohli", role: "Batter" },
      { name: "Devdutt Padikkal", role: "Batter" }, { name: "Phil Salt", role: "Wicketkeeper Batter" },
      { name: "Jitesh Sharma", role: "Batter" }, { name: "Jacob Bethell", role: "Allrounder" },
      { name: "Kanishk Chouhan", role: "Allrounder" }, { name: "Venkatesh Iyer", role: "Allrounder" },
      { name: "Vihaan Malhotra", role: "Allrounder" }, { name: "Mangesh Yadav", role: "Allrounder" },
      { name: "Krunal Pandya", role: "Allrounder" }, { name: "Romario Shepherd", role: "Allrounder" },
      { name: "Abhinandan Singh", role: "Bowler" }, { name: "Satvik Deswal", role: "Bowler" },
      { name: "Jacob Duffy", role: "Bowler" }, { name: "Josh Hazlewood", role: "Bowler" },
      { name: "Bhuvneshwar Kumar", role: "Bowler" }, { name: "Vicky Ostwal", role: "Bowler" },
      { name: "Rasikh Salam", role: "Bowler" }, { name: "Suyash Sharma", role: "Bowler" },
      { name: "Swapnil Singh", role: "Bowler" }, { name: "Nuwan Thushara", role: "Bowler" },
      { name: "Yash Dayal", role: "Bowler" }
    ]
  },
  {
    team: "SRH",
    players: [
      { name: "Salil Arora", role: "Batter" }, { name: "Travis Head", role: "Batter" },
      { name: "Ishan Kishan", role: "Batter" }, { name: "Heinrich Klaasen", role: "Batter" },
      { name: "Ravichandran Smaran", role: "Batter" }, { name: "Aniket Verma", role: "Batter" },
      { name: "Abhishek Sharma", role: "Allrounder" }, { name: "Brydon Carse", role: "Allrounder" },
      { name: "Harsh Dubey", role: "Allrounder" }, { name: "Jack Edwards", role: "Allrounder" },
      { name: "Liam Livingstone", role: "Allrounder" }, { name: "Kamindu Mendis", role: "Allrounder" },
      { name: "Nitish Kumar Reddy", role: "Allrounder" }, { name: "Shivam Mavi", role: "Allrounder" },
      { name: "Pat Cummins", role: "Bowler" }, { name: "Amit Kumar", role: "Bowler" },
      { name: "Krains Fuletra", role: "Bowler" }, { name: "Praful Hinge", role: "Bowler" },
      { name: "Eshan Malinga", role: "Bowler" }, { name: "Harshal Patel", role: "Bowler" },
      { name: "Sakib Hussain", role: "Bowler" }, { name: "Shivang Kumar", role: "Bowler" },
      { name: "Onkar Tarmale", role: "Bowler" }, { name: "Jaydev Unadkat", role: "Bowler" },
      { name: "Zeeshan Ansari", role: "Bowler" }
    ]
  },
  {
    team: "RR",
    players: [
      { name: "Aman Rao", role: "Batter" }, { name: "Shubham Dubey", role: "Batter" },
      { name: "Shimron Hetmyer", role: "Batter" }, { name: "Yashasvi Jaiswal", role: "Batter" },
      { name: "Dhruv Jurel", role: "Batter" }, { name: "Riyan Parag", role: "Batter" },
      { name: "Lhuan-dre Pretorius", role: "Batter" }, { name: "Ravi Singh", role: "Batter" },
      { name: "Vaibhav Sooryavanshi", role: "Batter" }, { name: "Sam Curran", role: "Allrounder" },
      { name: "Donovan Ferreira", role: "Allrounder" }, { name: "Ravindra Jadeja", role: "Allrounder" },
      { name: "Jofra Archer", role: "Bowler" }, { name: "Brijesh Sharma", role: "Bowler" },
      { name: "Nandre Burger", role: "Bowler" }, { name: "Tushar Deshpande", role: "Bowler" },
      { name: "Kwena Maphaka", role: "Bowler" }, { name: "Adam Milne", role: "Bowler" },
      { name: "Sushant Mishra", role: "Bowler" }, { name: "Vignesh Puthur", role: "Bowler" },
      { name: "Ravi Bishnoi", role: "Bowler" }, { name: "Sandeep Sharma", role: "Bowler" },
      { name: "Kuldeep Sen", role: "Bowler" }, { name: "Yash Raj Punja", role: "Bowler" },
      { name: "Yudhvir Singh", role: "Bowler" }
    ]
  },
  {
    team: "PBKS",
    players: [
      { name: "Shreyas Iyer", role: "Batter" }, { name: "Priyansh Arya", role: "Batter" },
      { name: "Pyla Avinash", role: "Batter" }, { name: "Harnoor Singh", role: "Batter" },
      { name: "Mitchell Owen", role: "Batter" }, { name: "Prabhsimran Singh", role: "Batter" },
      { name: "Vishnu Vinod", role: "Batter" }, { name: "Nehal Wadhera", role: "Batter" },
      { name: "Azmatullah Omarzai", role: "Allrounder" }, { name: "Cooper Connolly", role: "Allrounder" },
      { name: "Marco Jansen", role: "Allrounder" }, { name: "Musheer Khan", role: "Allrounder" },
      { name: "Shashank Singh", role: "Allrounder" }, { name: "Marcus Stoinis", role: "Allrounder" },
      { name: "Suryansh Shedge", role: "Allrounder" }, { name: "Arshdeep Singh", role: "Bowler" },
      { name: "Xavier Bartlett", role: "Bowler" }, { name: "Yuzvendra Chahal", role: "Bowler" },
      { name: "Praveen Dubey", role: "Bowler" }, { name: "Ben Dwarshuis", role: "Bowler" },
      { name: "Lockie Ferguson", role: "Bowler" }, { name: "Harpreet Brar", role: "Bowler" },
      { name: "Vishal Nishad", role: "Bowler" }, { name: "Vijaykumar Vyshak", role: "Bowler" },
      { name: "Yash Thakur", role: "Bowler" }
    ]
  },
  {
    team: "LSG",
    players: [
      { name: "Rishabh Pant", role: "Batter" }, { name: "Abdul Samad", role: "Batter" },
      { name: "Akshat Raghuwanshi", role: "Batter" }, { name: "Ayush Badoni", role: "Batter" },
      { name: "Matthew Breetzke", role: "Batter" }, { name: "Mukul Choudhary", role: "Batter" },
      { name: "Himmat Singh", role: "Batter" }, { name: "Josh Inglis", role: "Wicketkeeper Batter" },
      { name: "Aiden Markram", role: "Batter" }, { name: "Nicholas Pooran", role: "Batter" },
      { name: "Wanindu Hasaranga", role: "Allrounder" }, { name: "Arshin Kulkarni", role: "Allrounder" },
      { name: "Mitchell Marsh", role: "Allrounder" }, { name: "Shahbaz Ahmed", role: "Allrounder" },
      { name: "Akash Singh", role: "Bowler" }, { name: "Avesh Khan", role: "Bowler" },
      { name: "Mohammed Shami", role: "Bowler" }, { name: "Mohsin Khan", role: "Bowler" },
      { name: "Anrich Nortje", role: "Bowler" }, { name: "Prince Yadav", role: "Bowler" },
      { name: "Digvesh Rathi", role: "Bowler" }, { name: "Manimaran Siddharth", role: "Bowler" },
      { name: "Arjun Tendulkar", role: "Bowler" }, { name: "Naman Tiwari", role: "Bowler" },
      { name: "Mayank Yadav", role: "Bowler" }
    ]
  }
];

export const PLAYERS: Player[] = rawPlayerData.flatMap((teamData, tIdx) => 
  teamData.players.map((p, pIdx) => ({
    id: `${tIdx}-${pIdx}`,
    name: p.name,
    role: p.role as any,
    team: teamData.team,
    status: 'available' as const
  }))
).sort(() => Math.random() - 0.5);

export const INITIAL_PARTICIPANTS: Participant[] = PARTICIPANT_NAMES.map(name => ({
  id: name,
  name,
  budget: INITIAL_BUDGET,
  squad: {
    batters: [],
    bowlers: [],
    allrounders: [],
    subBatter: undefined,
    subBowler: undefined
  }
}));
