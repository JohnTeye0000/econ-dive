/* Key-terms glossary for the lesson sheet. EC_GLOSS: word → {m: meaning, h: headword}. EC_BASIC: common words that only show when nothing else is new.
   EC_PHRASES: two to four word terms, matched before single words. */
window.EC_GLOSS = (function () {
  const g = {}, add = (words, m, h) => words.split(" ").forEach(w => { g[w] = h ? { m, h } : { m }; });
  add("scarcity scarce", "too little of a resource to satisfy all wants", "scarcity");
  add("opportunity", "the next best alternative given up", "opportunity cost");
  add("economics economic", "the study of how people use scarce resources", "economics");
  add("wants", "things people would like to have; unlimited");
  add("needs", "things required to survive");
  add("resources", "inputs used to make goods and services");
  add("microeconomics", "the study of single markets, firms and households");
  add("macroeconomics", "the study of the whole economy");
  add("positive", "a statement of fact that can be tested");
  add("normative", "an opinion about what ought to be");
  add("ceteris paribus", "all other things equal", "ceteris paribus");
  add("paribus", "equal; part of 'ceteris paribus' (all else equal)");
  add("optimization", "choosing the best available option");
  add("equilibrium", "a state with no tendency to change; Qd = Qs");
  add("empiricism", "testing ideas with data");
  add("land", "natural resources; reward is rent");
  add("labour labor", "human work; reward is wages", "labour");
  add("capital", "machines, tools and buildings used to produce; reward is interest");
  add("entrepreneurship entrepreneur", "organising production and taking risks; reward is profit", "entrepreneurship");
  add("rent", "reward for land");
  add("wages wage", "reward for labour", "wages");
  add("interest", "reward for capital");
  add("profit", "reward for entrepreneurship");
  add("command", "an economy run by government planning", "command economy");
  add("laissez-faire", "free market with little government control");
  add("mixed", "an economy using both markets and government", "mixed economy");
  add("planning", "government deciding what to produce");
  add("ppf frontier", "the curve showing the most output possible with all resources used", "production possibility frontier");
  add("attainable", "possible to produce with current resources");
  add("unattainable", "beyond what current resources can produce");
  add("unemployed", "not being used (resources or workers)");
  add("unemployment", "workers able and willing to work but without jobs");
  add("efficient efficiency", "using resources without waste", "efficiency");
  add("growth", "an increase in the economy's capacity to produce");
  add("technology", "knowledge used to produce more from the same inputs");
  add("demand", "how much buyers will buy at each price", "demand");
  add("supply", "how much sellers will offer at each price", "supply");
  add("quantity", "the amount bought or sold");
  add("demanded", "the amount buyers want at a given price", "quantity demanded");
  add("supplied", "the amount sellers offer at a given price", "quantity supplied");
  add("schedule", "a table of prices and quantities");
  add("curve", "a line showing the price-quantity relationship");
  add("shift", "a move of the whole curve caused by a non-price factor");
  add("movement", "a move along a curve caused by the good's own price");
  add("determinants", "the factors that shift a curve");
  add("normal", "a good whose demand rises when income rises");
  add("inferior", "a good whose demand falls when income rises");
  add("giffen", "a good whose demand rises when its price rises", "Giffen good");
  add("substitutes substitute", "goods used in place of each other", "substitutes");
  add("complements complement complementary", "goods used together", "complements");
  add("luxury", "a good whose demand rises more than income");
  add("necessity necessities", "a good people need; demand is inelastic", "necessity");
  add("tastes preferences", "what consumers like", "tastes");
  add("income", "money received by a person or household");
  add("subsidy subsidies", "a payment from government that lowers producers' costs", "subsidy");
  add("tax taxes", "a payment to government that raises costs", "tax");
  add("expectations", "beliefs about future prices or incomes");
  add("surplus", "quantity supplied exceeds quantity demanded");
  add("shortage", "quantity demanded exceeds quantity supplied");
  add("ceiling", "a legal maximum price", "price ceiling");
  add("floor", "a legal minimum price", "price floor");
  add("binding", "a control that actually changes the market outcome");
  add("rationing", "sharing scarce goods by rules rather than price");
  add("black", "an illegal market for goods under price controls", "black market");
  add("minimum", "the lowest legal price or wage");
  add("elasticity elastic", "how strongly quantity responds to a change in price (or income)", "elasticity");
  add("inelastic", "quantity responds little to a change in price (elasticity below 1)");
  add("unitary", "elasticity exactly equal to 1");
  add("responsive responsiveness", "how much quantity reacts to change");
  add("revenue", "price × quantity sold");
  add("percentage", "change measured per 100");
  add("model models", "a simplified picture of reality", "model");
  add("variable variables", "something that can change in value", "variable");
  add("assumption assumptions", "something taken as given in a model", "assumption");
  add("ockham", "the idea of preferring the simplest explanation", "Ockham's razor");
  add("razor", "cutting away unnecessary detail");
  add("households", "families who supply factors and buy goods");
  add("firms", "businesses that hire factors and make goods");
  add("circular", "the flow of goods and money between households and firms", "circular flow");
  add("consumers consumer", "buyers of goods and services", "consumer");
  add("producers producer", "makers or sellers of goods and services", "producer");
  add("market", "where buyers and sellers meet");
  add("panacea", "a cure-all remedy");
  add("depreciation", "a fall in the value of a currency");
  add("deficit", "spending greater than income");
  add("inflation", "a general rise in prices");
  add("gdp", "the total value of goods and services produced in a year");
  add("budget", "a plan for spending limited money");
  return g;
})();
window.EC_BASIC = { price: 1, prices: 1, good: 1, goods: 1, services: 1, service: 1, quantity: 1, demand: 1, supply: 1, market: 1, increase: 1, decrease: 1, income: 1, firms: 1, choose: 1, choice: 1, choices: 1, resources: 1, buyers: 1, sellers: 1 };
window.EC_PHRASES = {
  "opportunity cost": "value of the next best alternative given up",
  "scale of preference": "wants ranked in order of importance",
  "law of demand": "price up, quantity demanded down (other things equal)",
  "law of supply": "price up, quantity supplied up (other things equal)",
  "all else equal": "ceteris paribus: hold everything else constant",
  "all other things": "ceteris paribus: everything else held constant",
  "price ceiling": "a legal maximum price; below equilibrium it causes a shortage",
  "price floor": "a legal minimum price; above equilibrium it causes a surplus",
  "black market": "illegal trading at prices above the legal ceiling",
  "free market": "an economy where prices and private choices decide",
  "command economy": "an economy where the government decides",
  "mixed economy": "an economy using both market and government",
  "production possibility": "the output combinations an economy can make",
  "production possibilities": "the output combinations an economy can make",
  "factors of production": "land, labour, capital and entrepreneurship",
  "price elasticity": "% change in quantity demanded ÷ % change in price",
  "income elasticity": "% change in quantity demanded ÷ % change in income",
  "cross elasticity": "% change in quantity of A ÷ % change in price of B",
  "normal good": "demand rises as income rises",
  "inferior good": "demand falls as income rises",
  "giffen good": "price rises, quantity demanded rises (exception to the law of demand)",
  "quantity demanded": "amount buyers want at one price",
  "quantity supplied": "amount sellers offer at one price",
  "market equilibrium": "price where quantity demanded equals quantity supplied",
  "circular flow": "the flow of goods, services and money between households and firms",
  "balance of payments": "record of a country's money flows with the rest of the world",
  "balance of trade": "exports minus imports",
  "exchange rate": "the price of one currency in terms of another",
  "general price level": "the average level of prices in the whole economy",
  "debt stock": "the total amount a country owes",
  "demand curve": "line showing quantity demanded at each price",
  "supply curve": "line showing quantity supplied at each price"
};
Object.assign(window.EC_PHRASES, {
  "positive statement": "a statement of fact that can be tested",
  "normative statement": "an opinion about what ought to be",
  "scale of preference": "wants ranked in order of importance",
  "increase in demand": "the whole demand curve shifts right (more wanted at every price)",
  "decrease in demand": "the whole demand curve shifts left (less wanted at every price)",
  "increase in quantity demanded": "a move down the demand curve after the price falls",
  "decrease in quantity demanded": "a move up the demand curve after the price rises",
  "increase in quantity supplied": "a move up the supply curve after the price rises",
  "decrease in quantity supplied": "a move down the supply curve after the price falls",
  "increase in supply": "the whole supply curve shifts right (more offered at every price)",
  "decrease in supply": "the whole supply curve shifts left (less offered at every price)",
  "elastic demand": "quantity demanded responds strongly to price (elasticity above 1)",
  "inelastic demand": "quantity demanded responds weakly to price (elasticity below 1)",
  "more elastic demand": "buyers respond strongly to a price change",
  "less elastic demand": "buyers respond weakly to a price change",
  "unitary elastic": "elasticity exactly 1: quantity changes by the same percentage as price",
  "perfectly inelastic": "quantity does not respond at all to price (vertical demand curve)",
  "normal good": "demand rises when income rises",
  "inferior good": "demand falls when income rises",
  "giffen goods": "very inferior goods whose demand rises when their price rises",
  "price will increase": "what a shortage causes",
  "next best alternative": "the best option given up when you choose",
});
