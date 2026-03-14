function showFunFact() {

    const facts = [
        "I initially misjudged what Computer Science entails. I assumed it was solely about coding, but I have since realized it involves far broader considerations.",
        "My goal is to develop personal tools to support my engineering work, while also building a safety net should the job market shift toward greater reliance on technology.",
        "I am deeply interested in the evolution of technology, particularly in the field of Artificial Intelligence (AI)"
    ];

    const randomFact = facts[Math.floor(Math.random() * facts.length)];

    document.getElementById("fact").textContent = randomFact;
}