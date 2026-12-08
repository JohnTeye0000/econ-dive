/* Study questions built from the three lectures (1, 2A, 2B), grouped by lecture topic. They fill the topic lists that the past papers do not cover. */
(function (X, F) {
  /* scarcity, choice, opportunity cost */
  X("scarcity", 1, "Economics is best described as the study of:", "how people choose to use scarce resources to satisfy unlimited wants", ["how to make money in the stock market", "how governments collect taxes", "how businesses keep accounts"], "Economics is about choice under scarcity.", "scarcity");
  X("scarcity", 1, "Scarcity exists because:", "resources are limited while wants are unlimited", ["people are lazy", "money is not printed enough", "governments restrict trade"], "Limited resources against unlimited wants is the definition.", "scarcity");
  X("scarcity", 2, "Which of these is a free good (no scarcity)?", "None, because every good that is useful uses some scarce resource", ["Water from a tap", "Land in a city", "A smartphone"], "In economics even 'free' goods usually use scarce resources, so scarcity applies everywhere.", "scarcity");
  X("scarcity", 2, "Because of scarcity, every society must:", "make choices", ["avoid trade", "ban consumption", "stop production"], "Scarcity forces choice, and each choice has an opportunity cost.", "scarcity");
  X("scarcity", 2, "Kofi has GH¢50. He can buy a textbook, a pair of sandals or a meal. He buys the textbook. The opportunity cost is:", "the better of the sandals and the meal, whichever he values more", ["GH¢50 only", "the sandals and the meal together", "nothing, because he got the book"], "Only the next best alternative counts.", "opp");
  X("scarcity", 2, "A student spends the evening studying economics instead of watching a film or visiting a friend. The opportunity cost is:", "the more valued of the film and the visit", ["both the film and the visit added together", "zero, because studying is free", "the price of the textbook"], "Next best alternative, not the sum of all alternatives.", "opp");
  X("scarcity", 1, "Opportunity cost is:", "the value of the next best alternative given up", ["the money price of the choice", "the total of all alternatives given up", "the cost of producing a good"], "Definition.", "opp");
  X("scarcity", 2, "Which of the following best shows that a decision has an opportunity cost?", "A farmer who plants maize cannot plant cassava on the same plot this season", ["A farmer who gets a bigger harvest", "A farmer who sells maize at a market", "A farmer who owns land"], "Using the same limited resource one way rules out the other.", "opp");
  X("scarcity", 1, "The arrangement of wants in order of importance is called:", "a scale of preference", ["a demand schedule", "a budget deficit", "a production plan"], "A scale of preference ranks wants.", "scarcity");
  X("scarcity", 2, "The three basic questions every economy must answer are:", "what to produce, how to produce, and for whom to produce", ["when, where and why to produce", "how much tax, how much interest, how much rent", "who works, who rests, who pays"], "What, how, for whom.", "systems");

  /* positive versus normative */
  X("posnorm", 1, "A positive statement is one that:", "can be tested against facts", ["says what ought to be done", "expresses an opinion", "always turns out to be true"], "Positive statements can be true or false but are testable.", "posnorm");
  X("posnorm", 1, "“The government should lower taxes on food.” This is:", "normative", ["positive", "both", "neither"], "‘Should’ is a value judgement.", "posnorm");
  X("posnorm", 1, "“Unemployment in Ghana was higher last year than the year before.” This is:", "positive", ["normative", "both", "neither"], "It can be checked with data.", "posnorm");
  X("posnorm", 2, "“The minimum wage causes unemployment.” This is:", "positive, because it can be tested even if it may be false", ["normative, because it is controversial", "normative, because economists disagree", "neither, because it is not proven"], "A positive statement can be false. What matters is that it is testable.", "posnorm");
  X("posnorm", 2, "“Rent controls are unfair to landlords.” This is:", "normative", ["positive", "neither", "a fact"], "‘Unfair’ is an opinion.", "posnorm");
  X("posnorm", 2, "Which of these is positive?", "A rise in the price of fuel reduces the demand for taxis", ["Fuel is too expensive", "The government ought to cut fuel prices", "Taxi drivers deserve higher incomes"], "Only the first is testable cause and effect.", "posnorm");

  /* micro vs macro and principles */
  X("micro", 1, "Which of the following is a macroeconomic issue?", "The rate of inflation in Ghana", ["The price of a loaf of bread at one bakery", "How a firm chooses its workers", "A student's choice of snack"], "Whole-economy totals are macro.", "micro");
  X("micro", 1, "Which of the following is a microeconomic issue?", "How a firm decides its price", ["The national unemployment rate", "The exchange rate", "Economic growth"], "A single firm is micro.", "micro");
  X("micro", 2, "The three principles of economics are:", "optimization, equilibrium and empiricism", ["scarcity, choice and cost", "supply, demand and price", "land, labour and capital"], "The lecture's three principles.", "princ");
  X("micro", 2, "‘People choose the best available option given their constraints’ is the principle of:", "optimization", ["equilibrium", "empiricism", "elasticity"], "Optimization = choosing the best.", "princ");
  X("micro", 2, "‘No one can gain by changing their behaviour’ describes:", "equilibrium", ["optimization", "empiricism", "ceteris paribus"], "Equilibrium = no incentive to change.", "princ");
  X("micro", 2, "Testing economic ideas with data is called:", "empiricism", ["optimization", "equilibrium", "normative analysis"], "Empiricism = evidence.", "princ");

  /* factors of production */
  X("factors", 1, "The reward for labour is:", "wages", ["rent", "interest", "profit"], "Labour → wages.", "factors");
  X("factors", 1, "The reward for entrepreneurship is:", "profit", ["wages", "rent", "interest"], "Entrepreneur → profit.", "factors");
  X("factors", 2, "In economics ‘capital’ means:", "machines, tools and buildings used to produce", ["money in the bank", "shares and bonds", "savings"], "Capital is physical, not money.", "factors");
  X("factors", 2, "A farmer buys a tractor. In economic terms the tractor is:", "capital", ["land", "labour", "entrepreneurship"], "A made tool used in production is capital.", "factors");
  X("factors", 2, "The factor that organises the other three and takes risks is:", "entrepreneurship", ["land", "capital", "labour"], "The entrepreneur combines land, labour and capital.", "factors");
  X("factors", 2, "Gold in the ground is an example of:", "land (natural resources)", ["capital", "labour", "entrepreneurship"], "‘Land’ covers all natural resources.", "factors");

  /* economic systems */
  X("systems", 1, "In a command economy, decisions about what to produce are made by:", "the government", ["consumers", "private firms", "banks"], "Central planning.", "systems");
  X("systems", 1, "A free-market economy relies mainly on:", "prices set by demand and supply", ["government plans", "tradition only", "rationing"], "Price signals coordinate decisions.", "systems");
  X("systems", 2, "An economy where both the market and the government play important roles is:", "a mixed economy", ["a command economy", "a free-market economy", "a traditional economy"], "Mixed = both.", "systems");
  X("systems", 2, "Which is a typical problem of a command economy?", "Shortages and surpluses because planners lack information", ["Firms respond quickly to consumers", "Prices adjust automatically", "Competition lowers prices"], "Planners cannot know what everyone wants.", "systems");
  X("systems", 2, "Which is a typical advantage of a free-market economy?", "Resources move to what consumers want through prices", ["Everyone gets equal incomes", "No shortages ever occur", "Government plans output exactly"], "Markets respond to consumer demand.", "systems");
  X("systems", 2, "A typical weakness of the free market is:", "inequality and neglect of social goods", ["central planning errors", "shortages caused by quotas", "no prices"], "Markets may leave some people and public goods behind.", "systems");

  /* PPF */
  X("ppf", 1, "A point INSIDE the production possibility frontier shows:", "unemployed or wasted resources", ["maximum efficiency", "an unattainable output", "economic growth"], "Inside = not using all resources fully.", "ppf");
  X("ppf", 1, "A point OUTSIDE the production possibility frontier is:", "not attainable with current resources", ["efficient", "wasteful", "typical of recession"], "Outside = beyond present capacity.", "ppf");
  X("ppf", 2, "An outward shift of the PPF is caused by:", "more resources or better technology", ["unemployment", "a fall in demand", "a price ceiling"], "Growth shifts the frontier outward.", "ppf");
  X("ppf", 2, "Moving along the PPF from one point to another shows:", "the opportunity cost of producing more of one good", ["economic growth", "unemployment", "inflation"], "More of one means less of the other.", "ppf");
  X("ppf", 2, "The PPF is bowed outward (concave) because:", "opportunity cost increases as more of a good is produced", ["resources are unlimited", "costs fall as output rises", "prices are fixed"], "Resources are not equally good at making everything.", "ppf");
  X("ppf", 3, "The frontier below shows clothing and food. Which point is attainable but means resources are wasted?", "Point C", ["Point A", "Point B", "Point D"], "Inside the curve = attainable but not using everything.", "ppf", F.ppf());

  /* demand */
  X("demand", 1, "The law of demand says that, other things equal, when the price of a good rises:", "the quantity demanded falls", ["demand rises", "supply falls", "quantity demanded rises"], "Price and quantity demanded move opposite ways.", "lawd");
  X("demand", 2, "A fall in the price of a good causes:", "a movement along the demand curve", ["a leftward shift of demand", "a rightward shift of demand", "a fall in supply"], "Own-price changes move along the curve.", "lawd");
  X("demand", 2, "A rise in consumers' incomes (normal good) causes:", "a rightward shift of the demand curve", ["a leftward shift", "a movement down the curve", "a fall in supply"], "Income is a non-price determinant.", "shiftd");
  X("demand", 2, "Which of these is NOT a determinant of demand?", "The cost of raw materials", ["Consumer income", "Consumer tastes", "The price of a substitute"], "Raw-material cost affects supply.", "shiftd");
  X("demand", 2, "Which is an exception to the law of demand?", "A Giffen good", ["A normal good", "A complement", "A luxury"], "Giffen goods (and status goods) can have demand that rises with price.", "lawd");
  X("demand", 2, "Market demand is obtained by:", "adding up individual demands at each price", ["adding the prices of all goods", "averaging incomes", "taking the largest buyer's demand"], "Horizontal summation of individual quantities.", "lawd");
  X("demand", 3, "Tea and coffee are substitutes. If the price of tea rises, demand for coffee:", "increases (shifts right)", ["decreases (shifts left)", "does not change", "moves along the same curve"], "Substitutes move together.", "rel");
  X("demand", 3, "Printers and ink cartridges are complements. If the price of ink rises, demand for printers:", "decreases (shifts left)", ["increases", "does not change", "moves along the curve"], "Complements move opposite.", "rel");
  X("demand", 3, "Given Qd = 10 000 − 200P, the quantity demanded at P = 20 is:", "6 000", ["4 000", "9 800", "10 000"], "10 000 − 200 × 20 = 6 000.", "calcEq");
  X("demand", 3, "Given Qd = 10 000 − 200P, at what price does quantity demanded fall to zero?", "50", ["20", "200", "10 000"], "0 = 10 000 − 200P gives P = 50.", "calcEq");

  /* supply */
  X("supply", 1, "The law of supply says that, other things equal, a higher price leads to:", "a greater quantity supplied", ["a smaller quantity supplied", "lower demand", "a leftward shift of supply"], "Price and quantity supplied move together.", "laws");
  X("supply", 2, "Which of these shifts the supply curve to the right?", "A fall in the cost of raw materials", ["A rise in wages", "A new tax on output", "A fall in the number of sellers"], "Lower costs raise supply.", "laws");
  X("supply", 2, "A subsidy to producers causes:", "an increase in supply", ["a decrease in supply", "a decrease in demand", "a movement along the curve"], "A subsidy lowers costs.", "laws");
  X("supply", 2, "A tax on producers causes:", "a decrease in supply (shift left)", ["an increase in supply", "an increase in demand", "no change"], "A tax raises costs.", "laws");
  X("supply", 2, "A rise in the price of the good itself causes:", "a movement along the supply curve", ["a shift right of supply", "a shift left of supply", "a fall in demand"], "Own price: movement along.", "laws");
  X("supply", 2, "Better technology causes:", "an increase in supply", ["a decrease in supply", "a rise in demand", "a price ceiling"], "More output from the same inputs.", "laws");

  /* equilibrium */
  X("equil", 1, "At equilibrium:", "quantity demanded equals quantity supplied", ["there is a surplus", "there is a shortage", "prices are zero"], "Equilibrium = market clears.", "eqm");
  X("equil", 2, "If the price is above equilibrium there is:", "a surplus, and the price tends to fall", ["a shortage, and the price tends to rise", "a surplus, and the price tends to rise", "equilibrium"], "Surplus pushes price down.", "eqm");
  X("equil", 2, "If the price is below equilibrium there is:", "a shortage, and the price tends to rise", ["a surplus, and the price tends to fall", "equilibrium", "a shortage, and the price tends to fall"], "Shortage pushes price up.", "eqm");
  X("equil", 2, "An increase in demand (with supply unchanged) causes:", "a higher price and a larger quantity", ["a lower price and a larger quantity", "a higher price and a smaller quantity", "a lower price and a smaller quantity"], "Shift demand right: move up the supply curve.", "eqm");
  X("equil", 2, "A decrease in supply (with demand unchanged) causes:", "a higher price and a smaller quantity", ["a lower price and a larger quantity", "a higher price and a larger quantity", "a lower price and a smaller quantity"], "Shift supply left.", "eqm");
  X("equil", 3, "A bad cocoa harvest affects the market for chocolate. Cocoa is an input, so:", "supply of chocolate falls and its price rises", ["demand for chocolate falls", "supply of chocolate rises", "the price of chocolate falls"], "Input costs shift supply.", "eqm");
  X("equil", 3, "Qd = 100 − 2P and Qs = 20 + 2P. The equilibrium price is:", "20", ["10", "30", "40"], "100 − 2P = 20 + 2P gives 4P = 80, so P = 20.", "calcEq");
  X("equil", 3, "Qd = 100 − 2P and Qs = 20 + 2P. The equilibrium quantity is:", "60", ["40", "80", "100"], "Q = 100 − 2 × 20 = 60.", "calcEq");
  X("equil", 3, "In the market shown, at a price of GH¢4 quantity demanded (400) exceeds quantity supplied (200). This gap of 200 is called:", "a shortage", ["a surplus", "an equilibrium", "a subsidy"], "At GH¢4 demand reads 400 and supply reads 200, so Qd > Qs.", "reading", F.market());

  /* elasticity */
  X("elast", 1, "Price elasticity of demand measures:", "how responsive quantity demanded is to a change in price", ["how much price rises over time", "how large demand is", "the slope of the supply curve"], "Responsiveness.", "elas");
  X("elast", 2, "If price elasticity of demand is 2.5, demand is:", "elastic", ["inelastic", "unitary", "perfectly inelastic"], "Above 1 = elastic.", "elas");
  X("elast", 2, "If price elasticity of demand is 0.4, a rise in price will:", "increase total revenue", ["decrease total revenue", "leave revenue unchanged", "reduce quantity by more than the price rise"], "Inelastic: the price rise outweighs the small fall in quantity.", "elas");
  X("elast", 3, "Price rises 10% and quantity demanded falls 30%. The elasticity (ignoring the sign) is:", "3", ["0.33", "20", "40"], "30 ÷ 10 = 3.", "calcE");
  X("elast", 3, "Income rises 20% and quantity demanded falls 10%. Income elasticity is:", "−0.5, so the good is inferior", ["0.5, so the good is normal", "2, so the good is a luxury", "−2, so the good is a Giffen good"], "−10 ÷ 20 = −0.5; negative means inferior.", "calcE");
  X("elast", 3, "The price of good A rises 10% and demand for good B rises 5%. Cross elasticity is:", "0.5, so they are substitutes", ["−0.5, so they are complements", "2, so they are complements", "0.5, so they are complements"], "Positive means substitutes.", "calcE");
  X("elast", 2, "Which good is likely to have the most inelastic demand?", "Salt", ["A holiday cruise", "A particular brand of soda", "A designer handbag"], "Necessities with few substitutes are inelastic.", "elas");
  X("elast", 2, "The longer the time period after a price change, demand tends to be:", "more elastic", ["less elastic", "perfectly inelastic", "unrelated to time"], "People find substitutes over time.", "elas");

  /* price controls */
  X("controls", 1, "A price ceiling is:", "a legal maximum price", ["a legal minimum price", "a tax on sellers", "a subsidy to buyers"], "Ceiling = cap.", "ctrl");
  X("controls", 1, "A price floor is:", "a legal minimum price", ["a legal maximum price", "a tax", "a quota"], "Floor = minimum.", "ctrl");
  X("controls", 2, "A price ceiling set below equilibrium causes:", "a shortage", ["a surplus", "no effect", "a rise in supply"], "Quantity demanded exceeds quantity supplied.", "ctrl");
  X("controls", 2, "A price floor set above equilibrium causes:", "a surplus", ["a shortage", "no effect", "a fall in supply"], "Quantity supplied exceeds quantity demanded.", "ctrl");
  X("controls", 2, "A price ceiling set ABOVE the equilibrium price:", "has no effect", ["causes a shortage", "causes a surplus", "causes a black market"], "A cap above the market price is not binding.", "ctrl");
  X("controls", 2, "A black market is most likely to appear when:", "a binding price ceiling creates a shortage", ["a price floor is set", "the market is in equilibrium", "supply rises"], "Buyers who cannot get goods turn to illegal trade at higher prices.", "ctrl");
  X("controls", 2, "A minimum wage set above the equilibrium wage tends to cause:", "unemployment", ["a labour shortage", "lower prices", "higher output"], "More workers supplied than demanded.", "ctrl");
  X("controls", 3, "A government keeps a surplus of farm produce off the market by buying it. This is:", "a way of dealing with a surplus", ["a way of dealing with a shortage", "a price ceiling", "a tax on farmers"], "Buying surplus supports the price floor.", "ctrl");

  /* models and methods */
  X("models", 1, "‘Ceteris paribus’ means:", "all other things being equal", ["all prices are fixed", "supply equals demand", "nothing can change"], "Hold other variables constant.", "model");
  X("models", 2, "Why do economists use models?", "To simplify reality and study one relationship at a time", ["Because the real world is simple", "To avoid using data", "To prove opinions"], "Models drop irrelevant detail.", "model");
  X("models", 2, "A variable is:", "something that can change in value", ["a fixed number", "a type of tax", "a government policy"], "Variables vary.", "model");
  X("models", 2, "‘Ockham’s razor’ advises economists to:", "prefer the simplest explanation and cut irrelevant detail", ["use the most complex model", "ignore data", "avoid assumptions"], "Simplicity.", "model");
  X("models", 2, "The circular flow model shows:", "how households and firms exchange goods, services and payments", ["how the government sets prices", "how the PPF shifts", "how elasticity is measured"], "Households sell factors and buy goods; firms do the reverse.", "model");
})(window.EC_X, window.EC_FIG);
