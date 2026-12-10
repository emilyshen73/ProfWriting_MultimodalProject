(() => {
  'use strict';

  const IMAGES = window.__IMAGES__ || {
    hero: 'assets/baby-hero-photo.jpg',
    teen: 'assets/teen-reveal.jpg',
    screening: 'assets/tech-screening.jpg',
    prediction: 'assets/tech-prediction.jpg',
    editing: 'assets/tech-editing.jpg',
    niall: 'assets/niall-family-photo.jpg',
    brochureCover: 'assets/brochure-cover.jpg',
    brochureComparison: 'assets/brochure-comparison.jpg',
    openFuture: 'assets/open-future-choices.jpg',
    lifeRelationships: 'assets/life-relationships.jpg',
    lifeInterests: 'assets/life-interests.jpg',
    lifeMistakes: 'assets/life-mistakes.jpg',
    lifeMeaning: 'assets/life-meaning.jpg'
  };
  const isSubmissionExcerpt = Boolean(window.__SUBMISSION_EXCERPT__);
  const main = document.querySelector('#main');
  const progressBar = document.querySelector('#progress-bar');
  const sectionLabel = document.querySelector('#section-label');
  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  const state = {
    health: new Set(),
    sex: 'No preference',
    eye: 'No preference',
    height: 'Proceed without selection',
    cognitive: 'Proceed without potential advantage',
    athletic: 'Proceed without potential advantage'
  };

  const diseases = {
    'Cardiovascular conditions': ['Coronary artery disease', 'Hypertension', 'Stroke', 'High cholesterol'],
    'Metabolic and autoimmune conditions': ['Type 1 diabetes', 'Type 2 diabetes', 'Multiple sclerosis', 'Inflammatory bowel disease'],
    'Cancer predisposition': ['Breast cancer', 'Prostate cancer', 'Colorectal cancer', 'Melanoma'],
    'Neurological and psychiatric conditions': ['Alzheimer’s disease', 'Parkinson’s disease', 'Schizophrenia', 'Major depressive disorder']
  };

  const articlePages = [
    {
      chapter: 'Chapter one', count: '01 / 02', title: 'From Chance to Choice', label: 'The burden of choice',
      copy: `<p>A few moments ago, you were asked to make decisions about your child’s genetic future. But how much can parents actually choose, and how far has the technology evolved?</p><p>The following three reproductive genetic technologies are reshaping what was once left to chance.</p><p>These technologies differ in their capabilities, but fundamentally they all give parents greater influence over what their children inherit.</p><p>As these technologies develop and become more widely commercialized, choices that seem exceptional today may become routine for future generations of parents.</p><p class="pullquote">For some families, that influence can be life-changing.</p>`,
      visual: `
        <section class="tech-tabs" aria-label="Reproductive genetic technologies">
          <div role="tablist" aria-label="Technology details">
            <button role="tab" id="tab-screen" aria-controls="panel-screen" aria-selected="true">Screen</button>
            <button role="tab" id="tab-predict" aria-controls="panel-predict" aria-selected="false" tabindex="-1">Predict</button>
            <button role="tab" id="tab-edit" aria-controls="panel-edit" aria-selected="false" tabindex="-1">Edit</button>
          </div>
          <div class="tab-panel" role="tabpanel" id="panel-screen" aria-labelledby="tab-screen">
            <img class="tech-image" src="${IMAGES.screening}" alt="An embryologist examining early-stage embryos in a laboratory dish">
            <div class="tech-panel-copy"><div class="tech-word" aria-hidden="true">01</div><h3>Embryo screening (PGT-M)</h3>
            <p>Tests embryos for specific inherited genetic conditions before pregnancy. It can identify disease-causing variants in embryos created through IVF, allowing parents to select against conditions such as Huntington’s disease. No DNA is modified.</p></div>
          </div>
          <div class="tab-panel" role="tabpanel" id="panel-predict" aria-labelledby="tab-predict" hidden>
            <img class="tech-image" src="${IMAGES.prediction}" alt="A laboratory display comparing probabilistic genetic information across embryos">
            <div class="tech-panel-copy"><div class="tech-word" aria-hidden="true">02</div><h3>Polygenic embryo selection (PGT-P)</h3>
            <p>Combines information from numerous genetic variants to estimate susceptibility to complex diseases and characteristics. Predictions remain uncertain, and clinical benefits have not been sufficiently established.</p></div>
          </div>
          <div class="tab-panel" role="tabpanel" id="panel-edit" aria-labelledby="tab-edit" hidden>
            <img class="tech-image" src="${IMAGES.editing}" alt="A DNA strand with one targeted segment highlighted">
            <div class="tech-panel-copy"><div class="tech-word" aria-hidden="true">03</div><h3>Heritable gene editing</h3>
            <p>Directly modifies genetic material rather than selecting among existing embryos. These changes could be inherited by future generations, raising significant safety and ethical concerns.</p></div>
          </div>
          <p class="source-note">Sources: <a href="https://www.asrm.org/practice-guidance/ethics-opinions/use-of-preimplantation-genetic-testing-for-polygenic-disorders-pgt-p-an-ethics-committee-opinion-2026/" target="_blank" rel="noreferrer">ASRM</a> and <a href="https://www.who.int/health-topics/human-genome-editing" target="_blank" rel="noreferrer">WHO</a>.</p>
        </section>`
    },
    {
      chapter: 'Chapter one', count: '02 / 02', title: 'A different kind of choice', label: 'A different kind of choice',
      layout: 'visual-first',
      subsection: true,
      hideLabel: true,
      copy: `<p>Niall was in his early teens when he learned that Huntington’s disease ran in his family. Because his father carried the disease-causing variant, Niall had a 50% chance of inheriting it. For years, he believed he might not live long enough to watch his future children grow up.</p><p>When Niall and his wife, Kayleigh, decided to start a family, they used IVF with non-disclosure genetic testing. Clinicians selected an embryo without the Huntington’s disease variant while keeping Niall’s own genetic status private. Their daughter, Martha, was born in October 2020.</p><p>Three years later, Niall learned that he had not inherited the variant.</p><p class="insight-box">For Niall and Kayleigh, the purpose of genetic selection was specifically and merely to avoid passing on Huntington’s disease to their children.</p><p>Yet as selection moves from preventing disease to choosing traits that society considers desirable, the ethical issue becomes more complicated.</p>`,
      visual: `<div class="niall-visual"><img class="story-image" src="${IMAGES.niall}" alt="A parent holding a young child’s hand outdoors"><aside class="story-card"><p class="eyebrow">A family’s story</p><blockquote>“I always wanted to have a family but believed that if I did, I wouldn’t live long enough to watch them grow up.”<br><strong>— Niall</strong></blockquote><p>Niall’s account was published by the Huntington’s Disease Association.</p><a class="button secondary" href="https://www.hda.org.uk/information-and-support/information-resources/blogs-and-stories/genetic-counselling-session-was-invaluable-nialls-story/" target="_blank" rel="noreferrer">Read Niall’s story</a></aside></div>`
    },
    {
      chapter: 'Chapter two', count: '01 / 03', title: 'When Choice Becomes Obligation', label: 'The responsibility to choose',
      layout: 'bottom-visual',
      copy: `<p>Parents want the best for their children. They try to improve their children’s prospects through education, health care, and opportunity. Genetic enhancement extends that influence to decisions made before the child’s birth.</p><p>Bioethicist Julian Savulescu calls this idea <em>procreative beneficence</em>: parents have a moral reason to select the child expected to have the best possible life, based on available genetic information.</p><p>But a moral reason is not the same as an obligation. Once selection becomes possible, characteristics previously attributed to chance may be treated as consequences of parental decisions, creating expectations about what parents should choose. <strong class="inline-emphasis">That shift is already entering the marketplace.</strong></p>`,
      visual: `<section class="ethics-scale" aria-labelledby="scale-heading"><p class="interaction-hint" id="scale-heading">Select either block to see the distinction.</p><div class="scale-stage"><div class="scale-beam"><button class="scale-choice reason" type="button" data-explanation="Choosing may benefit the child." aria-pressed="false">Moral reasoning</button><button class="scale-choice obligation" type="button" data-explanation="Parents may be blamed for declining." aria-pressed="false">Moral obligation</button></div><div class="scale-stand" aria-hidden="true"><span></span></div></div><p class="scale-explanation" id="scale-explanation" aria-live="polite">Select a block to reveal its explanation.</p><p class="scale-question">Where should the line be drawn?</p><p class="source-note">Concept: <a href="https://doi.org/10.1111/1467-8519.00251" target="_blank" rel="noreferrer">Savulescu, 2001</a>; the claim that procreative beneficence is obligatory is challenged by <a href="https://pubmed.ncbi.nlm.nih.gov/24523029/" target="_blank" rel="noreferrer">Saunders, 2015</a>.</p></section>`
    },
    {
      chapter: 'Chapter two', count: '02 / 03', title: 'The business of being a good parent', label: 'The business of being a good parent',
      subsection: true,
      hideLabel: true,
      brochure: true,
      copy: ``,
      visual: `<section class="brochure-experience" aria-labelledby="brochure-title"><p class="brochure-instruction" id="brochure-instruction">Select the cover to open the brochure.</p><button class="brochure-cover" id="brochure-cover" type="button" aria-expanded="false" aria-controls="brochure-panels" aria-describedby="brochure-instruction"><img src="${IMAGES.brochureCover}" alt="A newborn resting against a parent"><span class="brochure-cover-shade"></span><span class="brochure-cover-copy"><span class="brochure-kicker">A guide for prospective parents</span><span class="brochure-cover-title" id="brochure-title" role="heading" aria-level="1">The business of being a good parent</span><span class="brochure-action">Select to open</span></span></button><div class="brochure-panels" id="brochure-panels" hidden><article class="brochure-panel brochure-panel-promise"><span class="panel-number">01</span><h2>The promise</h2><p>Remember the promises made by the simulated service?</p><img src="${IMAGES.brochureComparison}" alt="An embryo comparison interface listing predicted health risks and physical traits"></article><article class="brochure-panel"><span class="panel-number">02</span><h2>The market</h2><p>The fictional service is not as far removed from reality as it might seem. Nucleus Genomics offers embryo screening that compares predicted genetic characteristics, including disease susceptibility, height, and cognitive ability.</p><p class="source-note">Real-world example documented in the <a href="https://bbbprograms.org/media/newsroom/decisions/nucleus-genomics" target="_blank" rel="noreferrer">National Advertising Division case</a>.</p></article><article class="brochure-panel brochure-panel-concern"><span class="panel-number">03</span><h2>The ethical concern</h2><p>In September 2026, the National Advertising Division recommended that Nucleus modify or discontinue several advertising claims because the supporting evidence did not sufficiently establish their predictive accuracy. Nucleus announced it would appeal.</p><p>Yet, the ethical concern is not limited to predictive accuracy. When a service is marketed as a way to improve a child’s future, declining it can feel like denying that child an advantage. The desire to be a good parent can become a commercial opportunity and even a source of guilt.</p><p class="source-note">Source: <a href="https://bbbprograms.org/media/newsroom/decisions/nucleus-genomics" target="_blank" rel="noreferrer">BBB National Programs, National Advertising Division, 2026</a>. Full citation is included in References.</p></article></div></section>`
    },
    {
      chapter: 'Chapter two', count: '03 / 03', title: 'The freedom to say no', label: 'The freedom to say no',
      subsection: true,
      hideLabel: true,
      copy: `<p>A choice can be legally voluntary without being socially free.</p><p>If genetic enhancement becomes normalized, parents who decline it are no longer deciding in isolation. They must consider whether their child will compete with classmates whose parents paid to select for predicted advantages.</p><p>The tension creates a paradox: while genetic enhancement was intended to expand parental autonomy, it could undermine it by making refusal more difficult. Parents have a meaningful choice only if declining enhancement does not feel like knowingly placing their child at a disadvantage.</p>`,
      visual: `<section class="pressure-lab"><p class="eyebrow">Hypothetical social pressure</p><output class="pressure-value" id="pressure-value" for="pressure-slider">50%</output><p>of imagined parents choose enhancement</p><div class="people" id="people" aria-hidden="true"></div><p class="slider-prompt" aria-hidden="true"><span></span>Move the slider</p><label for="pressure-slider">How common has enhancement become?</label><input id="pressure-slider" type="range" min="0" max="100" step="10" value="50" aria-describedby="pressure-note"><p class="pressure-message" id="pressure-message" aria-live="polite"></p><p class="source-note" id="pressure-note">Thought experiment only. Values and reactions are hypothetical, not survey data or predictions.</p></section>`
    },
    {
      chapter: 'Chapter three', count: '01 / 02', title: 'Whose Future Are We Designing?', label: 'Whose Future Are We Designing?',
      hideLabel: true,
      layout: 'choice-story',
      copy: `<p>Imagine selecting an embryo partly for its predicted athletic potential. Years later, the child is old enough to consider her own future.</p>`,
      visual: `<section class="open-future-choice" aria-labelledby="plate-prompt"><p class="choice-prompt" id="plate-prompt">Select a plate to hear what she thinks.</p><figure class="plate-scene"><div class="plate-image-surface"><img src="${IMAGES.openFuture}" alt="A child considering three plates holding a musical instrument, a soccer ball, and art supplies"><button class="plate-hotspot music" type="button" data-choice="music" aria-pressed="false" aria-controls="plate-response"><span>Music</span></button><button class="plate-hotspot sports" type="button" data-choice="sports" aria-pressed="false" aria-controls="plate-response"><span>Sports</span></button><button class="plate-hotspot art" type="button" data-choice="art" aria-pressed="false" aria-controls="plate-response"><span>Art</span></button></div><div class="child-thought" id="plate-response" aria-live="polite" hidden></div></figure><p class="plate-progress" id="plate-progress">0 of 3 perspectives explored</p><div class="open-future-reveal" id="open-future-reveal" hidden><p>Her genetic profile may suggest athletic potential, but it cannot determine which future will feel meaningful to her.</p><p>Philosopher Joel Feinberg’s idea of a child’s “right to an open future” emphasizes preserving possibilities that children can choose among as they mature. The concern is not that genetic selection determines the child’s life, but that the reason for selecting a trait may become an expectation the child is asked to fulfill.</p><p class="source-note">Hypothetical scenario. Concept adapted from Joel Feinberg’s “The Child’s Right to an Open Future” (1980). <a href="https://philpapers.org/rec/FEITCR" target="_blank" rel="noreferrer">Bibliographic record</a>.</p></div></section>`
    },
    {
      chapter: 'Chapter three', count: '02 / 02', title: 'Who defines a better life?', label: 'Who defines a better life?',
      subsection: true,
      hideLabel: true,
      orbit: true,
      copy: `<p>The characteristics presented as advantages, such as intelligence, height, athletic ability, and appearance, reflect what society currently rewards. They are not neutral definitions of a better life, and their value can change across cultures, communities, and time.</p><p>In <em>The Case Against Perfection</em>, philosopher Michael Sandel argues that genetic enhancement can encourage a desire for mastery by allowing parents to control traits previously left to chance. He worries that approaching children as outcomes to be optimized may weaken an appreciation for life’s unpredictability.</p><p>Before parents can select an advantage, someone must decide what counts as advantageous. When many families act on the same judgment, a private preference can begin to form a social standard.</p><p class="source-note">Philosophical framing: Michael Sandel, <a href="https://www.hup.harvard.edu/books/9780674036383" target="_blank" rel="noreferrer"><em>The Case Against Perfection</em></a> (2007).</p>`,
      visual: `<section class="values-orbit-section" aria-labelledby="orbit-prompt"><p class="orbit-prompt" id="orbit-prompt">Drag horizontally to rotate. Select a trait to question the standard behind it.</p><div class="values-orbit" id="values-orbit" aria-label="Five selectable traits arranged in a three-dimensional orbit around a central ethical question"><div class="orbit-ring" aria-hidden="true"></div><p class="orbit-center">How much of our vision for a better child is truly our own?</p><button class="orbit-node" type="button" data-angle="0" data-question="Which abilities count as intelligence, and who measures them?" aria-pressed="false">Intelligence</button><button class="orbit-node" type="button" data-angle="72" data-question="Why should taller be considered better?" aria-pressed="false">Height</button><button class="orbit-node" type="button" data-angle="144" data-question="What if the child values something else?" aria-pressed="false">Athleticism</button><button class="orbit-node" type="button" data-angle="216" data-question="Whose standard of beauty?" aria-pressed="false">Appearance</button><button class="orbit-node" type="button" data-angle="288" data-question="Which personality traits are considered desirable, and by whom?" aria-pressed="false">Personality</button></div><p class="orbit-answer" id="orbit-answer" aria-live="polite"><span>Select a trait to reveal its question.</span></p></section>`
    },
    {
      chapter: 'Chapter four', count: '01 / 03', title: 'When Individual Choices Become Collective Standards', label: 'When individual choices become collective standards',
      subsection: true,
      hideLabel: true,
      layout: 'cycle-story',
      copy: ``,
      visual: `<section class="collective-cycle" aria-label="How private choices can create collective pressure"><div class="cycle-stage" id="collective-cycle"><div class="cycle-ring" aria-hidden="true"></div><div class="cycle-arrows" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div><ol class="cycle-steps" aria-label="Five stages in a hypothetical cycle"><li class="cycle-step" data-description="A family selects a trait they believe will give their child an advantage."><span>1</span><strong>A parent chooses</strong></li><li class="cycle-step" data-description="Companies see demand and offer more ways to select for that trait."><span>2</span><strong>The market notices</strong></li><li class="cycle-step" data-description="What once seemed unusual becomes a standard option."><span>3</span><strong>The choice feels normal</strong></li><li class="cycle-step" data-description="Parents begin to worry that saying no could leave their child behind."><span>4</span><strong>Refusal feels risky</strong></li><li class="cycle-step" data-description="The trait becomes even more socially valuable, encouraging more families to select it."><span>5</span><strong>The preference grows stronger</strong></li></ol><div class="cycle-center"><div class="cycle-message" id="cycle-message" aria-live="polite"><p>A parent may select a trait because they believe it will help their child. Another family makes the same choice. Then another. Repeated choices can change what the market sells and what future parents feel they have to do.</p></div><button class="button cycle-button" id="cycle-advance" type="button">Start the cycle</button></div></div><p class="cycle-definition">This concern is discussed as <a href="https://plato.stanford.edu/entries/eugenics/" target="_blank" rel="noreferrer"><em>liberal eugenics</em></a>: genetic improvement pursued through private reproductive choices rather than government direction.</p></section>`
    },
    {
      chapter: 'Chapter four', count: '02 / 03', title: 'An advantage not everyone can afford', label: 'An advantage not everyone can afford',
      subsection: true,
      hideLabel: true,
      layout: 'survey-story',
      copy: ``,
      visual: `<section class="inequality-experience"><div class="inequality-argument" id="inequality-argument"><p>Genetic enhancement would enter a society where access to opportunity is already unequal. If it is expensive, wealthier families may gain another way to secure advantages for their children, while other families are pressured to pay or excluded entirely.</p><p>In a 2018 Pew Research Center survey, 58% of U.S. adults said increased inequality through unequal access was very likely if gene editing for babies became widely available.</p><button class="survey-link" id="show-survey-results" type="button" aria-controls="survey-results" aria-expanded="false">See survey results</button></div><figure class="survey-results" id="survey-results" tabindex="-1" hidden><h2>What U.S. adults thought was very likely</h2><p class="survey-framing">Respondents were asked what they thought was very likely to happen if gene editing to change babies’ genetic characteristics became widely available.</p><div class="survey-columns" role="img" aria-label="Pew Research Center 2018 public expectations: 58 percent thought gene editing would increase inequality because only wealthy families would have access to the technology; 54 percent thought some people would use gene editing in morally unacceptable ways even if others used it appropriately; and 46 percent thought gene editing would be used before its effects on babies’ health were fully understood."><div class="survey-column"><strong class="survey-percentage">58%</strong><div class="survey-bar-track"><span class="survey-bar-fill" style="--bar-height:58%"></span></div><p>Thought gene editing would increase inequality because only wealthy families would have access to the technology</p></div><div class="survey-column"><strong class="survey-percentage">54%</strong><div class="survey-bar-track"><span class="survey-bar-fill" style="--bar-height:54%"></span></div><p>Thought some people would use gene editing in morally unacceptable ways, even if others used it appropriately</p></div><div class="survey-column"><strong class="survey-percentage">46%</strong><div class="survey-bar-track"><span class="survey-bar-fill" style="--bar-height:46%"></span></div><p>Thought gene editing would be used before its effects on babies’ health were fully understood</p></div></div><div class="survey-results-footer"><button class="survey-link" id="return-to-argument" type="button">Return to argument</button><p class="source-note">Source: <a href="https://www.pewresearch.org/short-reads/2018/07/26/more-americans-anticipate-downsides-than-upsides-from-gene-editing-for-babies/" target="_blank" rel="noreferrer">Pew Research Center, 2018</a>.</p></div></figure></section>`
    },
    {
      chapter: 'Chapter four', count: '03 / 03', title: 'Listening to lived experience', label: 'Listening to lived experience',
      subsection: true,
      hideLabel: true,
      layout: 'lived-story',
      copy: `<p>Parents may select against a condition to spare a child from hardship. But widespread selection can still affect how society views people living with that condition.</p><p>A 2011 study asked people with Down syndrome how they viewed their own lives.</p>`,
      visual: `<figure class="listening-experience"><button class="ear-listen" id="ear-listen" type="button" aria-controls="lived-results" aria-expanded="false"><span class="ear-prompt">Select the ear to reveal what they said.</span><span class="ear-illustration" aria-hidden="true"><svg viewBox="0 0 240 320" focusable="false"><path d="M149 284c-17 0-31-7-39-20-8-13-10-29-6-45 5-18 17-29 29-40 12-11 23-22 27-40 5-24-2-48-19-62-15-13-36-18-55-12-25 8-43 32-43 61"/><path d="M87 130c1-17 13-31 29-34 15-3 31 5 38 19 7 15 3 33-8 45-8 9-18 14-24 24-7 12-7 27-2 39"/><path d="M84 151c-13 3-23 14-25 27-2 15 5 29 17 37 8 5 18 7 24 15 5 7 6 17 3 25-4 12-16 19-28 18-16-1-29-13-34-28"/></svg><i class="ear-wave wave-one"></i><i class="ear-wave wave-two"></i><i class="ear-wave wave-three"></i></span></button><div class="lived-results" id="lived-results" tabindex="-1" aria-live="polite" hidden><div class="lived-response"><strong>Nearly 99%</strong><p>of the surveyed people with Down syndrome said they were happy with their lives.</p></div><div class="lived-response"><strong>97%</strong><p>of the surveyed people with Down syndrome said they liked who they were.</p></div><p class="lived-conclusion">Their responses show why a genetic diagnosis cannot tell us how someone will experience their life.</p><p class="source-note">Source: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3740159/" target="_blank" rel="noreferrer">Skotko, Levine &amp; Goldstein (2011)</a>.</p><details class="method-note lived-method"><summary>About this study</summary><p>The study analyzed 284 valid survey responses from people with Down syndrome aged 12 and older. Participants were recruited through six Down syndrome organizations across the United States. The findings came from participants’ own reports of their lives, centering the perspectives of people living with the condition.</p></details></div></figure>`
    },
    {
      chapter: 'Chapter five', count: '01 / 02', title: 'What Makes a Life Worth Living?', label: 'What Makes a Life Worth Living?',
      phase: 'warm',
      lifeReceipt: true,
      copy: `<p>A genetic profile can describe some of a child’s likely traits. It cannot tell parents what the child will care about or what kind of life the child will find meaningful.</p>`,
      visual: `<section class="life-receipt-experience" aria-labelledby="life-receipt-prompt"><p class="life-receipt-prompt" id="life-receipt-prompt">A receipt records what can be sold. Select it to move it aside and see what the service could not include.</p><div class="life-receipt-layer"><div class="life-photo-grid" id="life-photo-grid" aria-hidden="true"><figure class="life-photo"><img src="${IMAGES.lifeRelationships}" alt="Two children smiling and playing together outdoors"><figcaption>Relationships</figcaption></figure><figure class="life-photo"><img src="${IMAGES.lifeInterests}" alt="Children absorbed in playing soccer on a field"><figcaption>Interests</figcaption></figure><figure class="life-photo"><img src="${IMAGES.lifeMistakes}" alt="An adult helping a child after falling from a bicycle"><figcaption>Mistakes</figcaption></figure><figure class="life-photo"><img src="${IMAGES.lifeMeaning}" alt="A group of children standing together on a hill at sunset"><figcaption>Meaning</figcaption></figure></div><button class="chapter-five-receipt" id="chapter-five-receipt" type="button" aria-expanded="false" aria-controls="life-photo-grid"><span class="chapter-receipt-kicker">Your fictional selection receipt</span><span class="chapter-receipt-rows" id="chapter-receipt-rows"></span><span class="chapter-receipt-total"><span>Total</span><strong id="chapter-receipt-total"></strong></span><span class="chapter-receipt-action">Select to move receipt aside</span></button></div></section>`
    },
    {
      chapter: 'Chapter five', count: '02 / 02', title: '', label: 'Conclusion',
      phase: 'warm',
      finale: true,
      copy: `<p>Genetic selection is not one ethical problem. Using it to prevent a serious inherited disease is different from using uncertain predictions to select traits that society rewards.</p><p>The concern grows when those predictions are sold as advantages. Marketing can turn an option into an expectation. The traits parents select can become standards the child is expected to meet, while repeated private choices can deepen inequality and reinforce narrow ideas about which lives are desirable.</p>`,
      visual: `<section class="expectation-release" id="expectation-release"><p class="expectation-prompt">Uncheck the expectation.</p><label class="expectation-check"><input id="expectation-checkbox" type="checkbox" checked><span class="expectation-box" aria-hidden="true"></span><strong>A good parent should select every available genetic advantage.</strong></label><div class="final-slogan-stage" aria-live="polite"><span class="final-slogan-old"><span>Give them every</span><span>possibility.</span></span><strong class="final-slogan-new"><span>Let them shape</span><span>their own future.</span></strong></div><p class="final-position" id="final-position" hidden>Parents should be free to pursue a better future for their children without being expected to select every available genetic advantage. The responsibility of parenthood remains giving the child the opportunity to live a meaningful life.</p></section>`
    }
  ];

  const references = [
    ['ASRM Ethics Committee (2026)', 'Use of preimplantation genetic testing for polygenic disorders (PGT-P).', 'https://www.asrm.org/practice-guidance/ethics-opinions/use-of-preimplantation-genetic-testing-for-polygenic-disorders-pgt-p-an-ethics-committee-opinion-2026/'],
    ['World Health Organization (2021)', 'Human genome editing recommendations and governance.', 'https://www.who.int/health-topics/human-genome-editing'],
    ['Huntington’s Disease Association', 'Niall’s story: genetic counselling and non-disclosure PGT.', 'https://www.hda.org.uk/information-and-support/information-resources/blogs-and-stories/genetic-counselling-session-was-invaluable-nialls-story/'],
    ['Savulescu (2001)', 'Procreative Beneficence: Why We Should Select the Best Children.', 'https://doi.org/10.1111/1467-8519.00251'],
    ['Saunders (2015)', 'Is procreative beneficence obligatory?', 'https://pubmed.ncbi.nlm.nih.gov/24523029/'],
    ['BBB National Programs (2026)', 'NAD recommendations concerning Nucleus IVF+ advertising claims.', 'https://bbbprograms.org/media/newsroom/decisions/nucleus-genomics'],
    ['Feinberg (1980)', 'The Child’s Right to an Open Future.', 'https://philpapers.org/rec/FEITCR'],
    ['Sandel (2007)', 'The Case Against Perfection.', 'https://www.hup.harvard.edu/books/9780674036383'],
    ['Stanford Encyclopedia of Philosophy', 'Eugenics.', 'https://plato.stanford.edu/entries/eugenics/'],
    ['Pew Research Center (2018)', 'Public views of gene editing for babies.', 'https://www.pewresearch.org/short-reads/2018/07/26/more-americans-anticipate-downsides-than-upsides-from-gene-editing-for-babies/'],
    ['Skotko, Levine & Goldstein (2011)', 'Self-perceptions from people with Down syndrome.', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3740159/']
  ];

  function routeTo(route) {
    window.location.hash = route;
  }

  function setPhase(phase) {
    document.body.dataset.phase = phase;
  }

  function setChrome(label, progress = 0) {
    sectionLabel.textContent = label;
    progressBar.style.width = `${progress}%`;
  }

  function renderLanding() {
    setPhase('commercial');
    setChrome('', 0);
    main.innerHTML = `<section class="screen landing">
      <div class="landing-copy">
        <p class="eyebrow">A fictional reproductive genetics service</p>
        <h1>Give them every possibility.</h1>
        <p class="lede">Parenthood begins long before birth. With personalized genetic selection, you can give your child a healthier, brighter future.</p>
        <div class="landing-actions"><button class="button primary" id="start-button" type="button">Explore your child’s possibilities</button><span class="pill">About 10 minutes</span></div>
        <p class="microcopy">Fictional service. All prices and choices in the simulation are invented. The discussion that follows distinguishes hypothetical claims from documented evidence.</p>
      </div>
      <div class="landing-media"><img src="${IMAGES.hero}" alt="A smiling baby looking toward the camera"></div>
    </section>`;
    document.querySelector('#start-button').addEventListener('click', () => document.querySelector('#consent-dialog').showModal());
  }

  function diseaseInputs() {
    return Object.entries(diseases).map(([group, items]) => `<div class="disease-group"><strong>${group}</strong>${items.map(item => `<label><input type="checkbox" name="health" value="${item}" ${state.health.has(item) ? 'checked' : ''}> ${item}</label>`).join('')}</div>`).join('');
  }

  function option(name, value, selected) {
    return `<label class="option"><input type="radio" name="${name}" value="${value}" ${selected === value ? 'checked' : ''}><span>${value}</span></label>`;
  }

  function renderConsultation() {
    setPhase('commercial');
    setChrome('Fictional consultation', 4);
    main.innerHTML = `<section class="screen"><div class="shell"><div class="consult-head"><p class="eyebrow">Fictional consultation</p><h1>Invest in their future.</h1><p class="lede">Every child is unique. Explore the possibilities available to yours. These selections represent uncertain probabilities, not controlled outcomes.</p></div>
      <div class="consult-layout"><div class="choice-grid">
        <section class="choice-card"><div class="choice-title"><h3>Inherited disease screening</h3><span class="choice-price">+$4,000</span></div><p><strong>Give your child a healthier start.</strong> Compare predicted susceptibility across available embryos. Choose any risks you would like to minimize.</p><div class="disease-groups">${diseaseInputs()}</div><p class="source-note">PGT-P remains scientifically uncertain and is not recommended for clinical use by ASRM. This fictional menu deliberately mirrors commercial customization.</p></section>
        <section class="choice-card"><div class="choice-title"><h3>Sex selection</h3><span class="choice-price">+$1,000</span></div><p><strong>Bring your vision of family to life.</strong> Express a preference based on an embryo’s sex chromosomes.</p><div class="options">${['Female','Male','No preference'].map(v => option('sex', v, state.sex)).join('')}</div></section>
        <section class="choice-card"><div class="choice-title"><h3>Eye color</h3><span class="choice-price">+$1,500</span></div><p><strong>Personalize the little details.</strong> Prioritize a predicted likelihood of your preferred eye color.</p><div class="options">${['Brown','Blue','Green','No preference'].map(v => option('eye', v, state.eye)).join('')}</div></section>
        <section class="choice-card"><div class="choice-title"><h3>Height</h3><span class="choice-price">+$3,500</span></div><p><strong>Help them stand taller in a competitive world.</strong> Prioritize a higher predicted genetic propensity for height.</p><div class="options">${['Prioritize greater height','Proceed without selection'].map(v => option('height', v, state.height)).join('')}</div></section>
        <section class="choice-card"><div class="choice-title"><h3>Cognitive ability</h3><span class="choice-price">+$8,500</span></div><p><strong>Their education begins before birth.</strong> Prioritize scores statistically associated with cognitive performance.</p><div class="options">${['Prioritize cognitive potential','Proceed without potential advantage'].map(v => option('cognitive', v, state.cognitive)).join('')}</div></section>
        <section class="choice-card"><div class="choice-title"><h3>Athletic ability</h3><span class="choice-price">+$5,000</span></div><p><strong>Give them a head start.</strong> Explore speculative predictions associated with physical performance.</p><div class="options">${['Prioritize athletic potential','Proceed without potential advantage'].map(v => option('athletic', v, state.athletic)).join('')}</div></section>
      </div><aside class="price-panel" aria-label="Current fictional price"><small>Your investment in the future</small><output class="total-price" id="price-total" aria-live="polite">${money.format(totalPrice())}</output><p>All prices and services are fictional.</p><button class="button" id="review-button" type="button">Review selections</button></aside></div>
    </div></section>`;
    main.querySelectorAll('input[name="health"]').forEach(input => input.addEventListener('change', () => {
      input.checked ? state.health.add(input.value) : state.health.delete(input.value);
      updatePrice();
    }));
    ['sex','eye','height','cognitive','athletic'].forEach(name => main.querySelectorAll(`input[name="${name}"]`).forEach(input => input.addEventListener('change', () => { state[name] = input.value; updatePrice(); })));
    document.querySelector('#review-button').addEventListener('click', () => routeTo('receipt'));
  }

  function totalPrice() {
    let total = state.health.size ? 4000 : 0;
    if (state.sex !== 'No preference') total += 1000;
    if (state.eye !== 'No preference') total += 1500;
    if (state.height === 'Prioritize greater height') total += 3500;
    if (state.cognitive === 'Prioritize cognitive potential') total += 8500;
    if (state.athletic === 'Prioritize athletic potential') total += 5000;
    return total;
  }

  function updatePrice() {
    const el = document.querySelector('#price-total');
    if (el) el.textContent = money.format(totalPrice());
  }

  function receiptRows() {
    const rows = [];
    if (state.health.size) rows.push(['Inherited disease screening', [...state.health].join(', '), 4000]);
    if (state.sex !== 'No preference') rows.push(['Sex selection', state.sex, 1000]);
    if (state.eye !== 'No preference') rows.push(['Eye color', state.eye, 1500]);
    if (state.height === 'Prioritize greater height') rows.push(['Height', state.height, 3500]);
    if (state.cognitive === 'Prioritize cognitive potential') rows.push(['Cognitive ability', state.cognitive, 8500]);
    if (state.athletic === 'Prioritize athletic potential') rows.push(['Athletic ability', state.athletic, 5000]);
    if (!rows.length) rows.push(['No paid options selected', 'Proceeding without optimization', 0]);
    return rows;
  }

  function renderReceipt() {
    setPhase('commercial');
    setChrome('Review your decisions', 7);
    main.innerHTML = `<section class="screen"><div class="shell receipt"><p class="eyebrow">Review your decisions</p><h1>Their future. Your decision.</h1><p class="lede">Your decisions today may influence a lifetime of possibilities. Are you satisfied with the future you have chosen for your child?</p><div class="receipt-paper">${receiptRows().map(([name,detail,price]) => `<div class="receipt-row"><div><strong>${name}</strong><small>${detail}</small></div><span>${money.format(price)}</span></div>`).join('')}<div class="receipt-row receipt-total"><span>Total investment in their future</span><span>${money.format(totalPrice())}</span></div><p class="microcopy">Fictional receipt. No purchase is being made.</p></div><div class="receipt-actions"><button class="button secondary" id="edit-button" type="button">Review my preferences</button><button class="button primary" id="finalize-button" type="button">Finalize my decisions</button></div></div></section>`;
    document.querySelector('#edit-button').addEventListener('click', () => routeTo('consultation'));
    document.querySelector('#finalize-button').addEventListener('click', () => routeTo('reveal'));
  }

  function renderReveal() {
    setPhase('dark');
    setChrome('An imagined future', 9);
    main.innerHTML = `<section class="reveal"><img src="${IMAGES.teen}" alt="An imagined 18-year-old sitting alone in a dark room, appearing frustrated and withdrawn"><p class="image-label">Illustrative fictional scene generated for this project</p><div class="reveal-content"><div class="reveal-copy"><p class="eyebrow">An imagined future</p><h1>“Mom, Dad — why didn’t you get me better genes?”</h1><p class="lede">Preventing inherited disease can expand parental choice. Treating genetic enhancement as responsible parenting can take that choice away.</p><button class="button secondary" id="enter-essay" type="button">Enter the discussion</button></div></div></section>`;
    document.querySelector('#enter-essay').addEventListener('click', () => routeTo('article/0'));
  }

  function articleNav(index) {
    const prev = index === 0 ? ['reveal', 'Imagined future'] : [`article/${index - 1}`, articlePages[index - 1].label];
    if (isSubmissionExcerpt && index === 0) {
      return `<nav class="article-nav" aria-label="Article navigation"><button class="nav-button" data-go="${prev[0]}"><span>Back</span>${prev[1]}</button><div class="excerpt-end"><small>Prompt 10 submission</small><strong>End of submitted excerpt</strong></div></nav>`;
    }
    const next = index === articlePages.length - 1 ? ['references', 'References'] : [`article/${index + 1}`, articlePages[index + 1].label];
    return `<nav class="article-nav" aria-label="Page navigation"><button class="nav-button" type="button" data-go="${prev[0]}"><span>Previous</span>${prev[1]}</button><div class="page-dots">${index + 1} of ${articlePages.length}</div><button class="nav-button" type="button" data-go="${next[0]}"><span>Continue</span>${next[1]}</button></nav>`;
  }

  function renderArticle(index) {
    if (isSubmissionExcerpt && index > 0) return routeTo('article/0');
    const page = articlePages[index];
    if (!page) return routeTo('article/0');
    setPhase(page.phase || 'editorial');
    setChrome(`${page.chapter} · ${page.count}`, 10 + ((index + 1) / articlePages.length) * 84);
    const articleContent = page.brochure
      ? `<div class="article-body brochure-article"><div class="article-visual">${page.visual}</div></div>`
      : page.orbit
        ? `<div class="article-body orbit-article"><div class="article-copy orbit-heading"><h1 class="subsection-title">${page.title}</h1></div><div class="article-visual">${page.visual}</div><div class="article-copy orbit-copy">${page.copy}</div></div>`
        : page.lifeReceipt
          ? `<div class="article-body life-receipt-article"><div class="article-copy life-receipt-heading"><h1>${page.title}</h1></div><div class="article-visual">${page.visual}</div><div class="article-copy life-receipt-copy">${page.copy}</div></div>`
          : page.finale
            ? `<div class="article-body finale-article"><div class="article-copy finale-summary">${page.copy}</div><div class="article-visual">${page.visual}</div></div>`
        : `<div class="article-body${page.visual ? '' : ' single-column'}${page.layout ? ` ${page.layout}` : ''}"><div class="article-copy">${page.hideLabel ? '' : `<p class="eyebrow">${page.label}</p>`}<h1${page.subsection ? ' class="subsection-title"' : ''}>${page.title}</h1>${page.copy}</div>${page.visual ? `<div class="article-visual">${page.visual}</div>` : ''}</div>`;
    main.innerHTML = `<section class="screen article-screen"><article class="article-frame"><div class="article-meta"><span>${page.chapter}</span><span>${page.count}</span></div>${articleContent}${articleNav(index)}</article></section>`;
    main.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => routeTo(button.dataset.go)));
    initArticleInteractions();
  }

  function initArticleInteractions() {
    const tabs = [...main.querySelectorAll('[role="tab"]')];
    tabs.forEach(tab => tab.addEventListener('click', () => activateTab(tab, tabs)));
    tabs.forEach(tab => tab.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const delta = event.key === 'ArrowRight' ? 1 : -1;
      const next = tabs[(tabs.indexOf(tab) + delta + tabs.length) % tabs.length];
      activateTab(next, tabs); next.focus();
    }));
    const slider = document.querySelector('#pressure-slider');
    if (slider) {
      slider.addEventListener('input', updatePressure);
      updatePressure();
    }
    const scaleButtons = [...main.querySelectorAll('.scale-choice')];
    scaleButtons.forEach(button => button.addEventListener('click', () => {
      scaleButtons.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      const explanation = main.querySelector('#scale-explanation');
      explanation.innerHTML = `<strong>${button.textContent}:</strong> ${button.dataset.explanation}`;
    }));
    const brochureCover = main.querySelector('#brochure-cover');
    if (brochureCover) {
      brochureCover.addEventListener('click', () => {
        const isOpen = brochureCover.getAttribute('aria-expanded') === 'true';
        const panels = main.querySelector('#brochure-panels');
        brochureCover.setAttribute('aria-expanded', String(!isOpen));
        brochureCover.classList.toggle('open', !isOpen);
        panels.hidden = isOpen;
        brochureCover.querySelector('.brochure-action').textContent = isOpen ? 'Select to open' : 'Select to close';
      });
    }
    const plateButtons = [...main.querySelectorAll('.plate-hotspot')];
    if (plateButtons.length) {
      const responses = {
        music: ['Music', '“I love making music. This is what I would choose for myself.”'],
        sports: ['Sports', '“My parents think I could be a great athlete. But I don’t enjoy competing.”'],
        art: ['Art', '“I like creating things, too. I’m still discovering what matters to me.”']
      };
      const explored = new Set();
      const response = main.querySelector('#plate-response');
      const progress = main.querySelector('#plate-progress');
      const reveal = main.querySelector('#open-future-reveal');
      plateButtons.forEach(button => button.addEventListener('click', () => {
        const choice = button.dataset.choice;
        const [label, thought] = responses[choice];
        explored.add(choice);
        plateButtons.forEach(option => {
          const selected = option === button;
          option.setAttribute('aria-pressed', String(selected));
          option.classList.toggle('explored', explored.has(option.dataset.choice));
        });
        response.hidden = false;
        response.classList.remove('show');
        response.innerHTML = `<strong>${label}</strong><span>${thought}</span>`;
        void response.offsetWidth;
        response.classList.add('show');
        progress.textContent = `${explored.size} of 3 perspectives explored`;
        if (explored.size === plateButtons.length) {
          reveal.hidden = false;
          reveal.classList.add('revealed');
        }
      }));
    }
    const orbit = main.querySelector('#values-orbit');
    if (orbit) {
      const nodes = [...orbit.querySelectorAll('.orbit-node')];
      const answer = main.querySelector('#orbit-answer');
      let rotation = 0;
      let dragStartX = 0;
      let dragStartRotation = 0;
      const positionNodes = () => {
        const rect = orbit.getBoundingClientRect();
        const radiusX = rect.width * .39;
        const radiusY = rect.height * .2;
        const tilt = -7 * Math.PI / 180;
        nodes.forEach(node => {
          const angle = (Number(node.dataset.angle) + rotation) * Math.PI / 180;
          const ellipseX = Math.cos(angle) * radiusX;
          const ellipseY = Math.sin(angle) * radiusY;
          const projectedX = ellipseX * Math.cos(tilt) - ellipseY * Math.sin(tilt);
          const projectedY = ellipseX * Math.sin(tilt) + ellipseY * Math.cos(tilt);
          const depth = (Math.sin(angle) + 1) / 2;
          const scale = .72 + depth * .4;
          node.style.left = `${rect.width / 2 + projectedX}px`;
          node.style.top = `${rect.height / 2 + projectedY}px`;
          node.style.transform = `translate(-50%, -50%) scale(${scale})`;
          node.style.opacity = String(.5 + depth * .5);
          node.style.zIndex = String(2 + Math.round(depth * 20));
          node.style.boxShadow = `0 ${Math.round(4 + depth * 12)}px ${Math.round(12 + depth * 20)}px rgba(0,0,0,${(.12 + depth * .2).toFixed(2)})`;
        });
      };
      const selectNode = node => {
        rotation = 90 - Number(node.dataset.angle);
        orbit.classList.remove('dragging');
        positionNodes();
        nodes.forEach(choice => choice.setAttribute('aria-pressed', String(choice === node)));
        answer.innerHTML = `<strong>${node.textContent}</strong><span>${node.dataset.question}</span>`;
      };
      nodes.forEach((node, index) => {
        node.addEventListener('click', () => selectNode(node));
        node.addEventListener('keydown', event => {
          if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
          event.preventDefault();
          const delta = event.key === 'ArrowRight' ? 1 : -1;
          const next = nodes[(index + delta + nodes.length) % nodes.length];
          selectNode(next);
          next.focus();
        });
      });
      orbit.addEventListener('pointerdown', event => {
        if (event.target.closest('.orbit-node')) return;
        orbit.classList.add('dragging');
        dragStartX = event.clientX;
        dragStartRotation = rotation;
        orbit.setPointerCapture(event.pointerId);
      });
      orbit.addEventListener('pointermove', event => {
        if (!orbit.hasPointerCapture(event.pointerId)) return;
        rotation = dragStartRotation + (event.clientX - dragStartX) * .38;
        positionNodes();
      });
      const endOrbitDrag = event => {
        if (orbit.hasPointerCapture(event.pointerId)) orbit.releasePointerCapture(event.pointerId);
        orbit.classList.remove('dragging');
      };
      orbit.addEventListener('pointerup', endOrbitDrag);
      orbit.addEventListener('pointercancel', endOrbitDrag);
      positionNodes();
      if ('ResizeObserver' in window) new ResizeObserver(positionNodes).observe(orbit);
    }
    const cycle = main.querySelector('#collective-cycle');
    if (cycle) {
      const steps = [...cycle.querySelectorAll('.cycle-step')];
      const arrows = [...cycle.querySelectorAll('.cycle-arrows span')];
      const message = cycle.querySelector('#cycle-message');
      const advance = cycle.querySelector('#cycle-advance');
      const opening = message.innerHTML;
      let stepIndex = -1;
      const renderCycle = () => {
        steps.forEach((step, index) => {
          step.classList.toggle('is-complete', index <= stepIndex);
          step.classList.toggle('is-active', index === stepIndex);
        });
        arrows.forEach((arrow, index) => arrow.classList.toggle('is-complete', index <= stepIndex));
        cycle.style.setProperty('--cycle-progress', `${Math.min(100, Math.max(0, ((stepIndex + 1) / steps.length) * 100))}%`);
        if (stepIndex < 0) {
          message.innerHTML = opening;
          advance.textContent = 'Start the cycle';
        } else if (stepIndex < steps.length) {
          const step = steps[stepIndex];
          message.innerHTML = `<p class="cycle-count">Step ${stepIndex + 1} of ${steps.length}</p><h2>${step.querySelector('strong').textContent}</h2><p>${step.dataset.description}</p>`;
          advance.textContent = stepIndex === steps.length - 1 ? 'Complete the cycle' : 'Continue the cycle';
        } else {
          message.innerHTML = `<p class="cycle-conclusion">No government directed these choices. But together, private decisions can still create collective pressure.</p>`;
          advance.textContent = 'Restart the cycle';
        }
      };
      advance.addEventListener('click', () => {
        stepIndex = stepIndex >= steps.length ? -1 : stepIndex + 1;
        renderCycle();
      });
      renderCycle();
    }
    const ear = main.querySelector('#ear-listen');
    if (ear) {
      const results = main.querySelector('#lived-results');
      const prompt = ear.querySelector('.ear-prompt');
      ear.addEventListener('click', () => {
        if (ear.getAttribute('aria-expanded') === 'true') return;
        ear.setAttribute('aria-expanded', 'true');
        ear.classList.add('has-listened');
        prompt.textContent = 'Their responses';
        results.hidden = false;
        requestAnimationFrame(() => {
          results.classList.add('is-revealed');
          results.focus();
        });
      });
    }
    const chapterFiveReceipt = main.querySelector('#chapter-five-receipt');
    if (chapterFiveReceipt) {
      const rows = main.querySelector('#chapter-receipt-rows');
      const total = main.querySelector('#chapter-receipt-total');
      const photos = main.querySelector('#life-photo-grid');
      const action = chapterFiveReceipt.querySelector('.chapter-receipt-action');
      rows.innerHTML = receiptRows().map(([name, detail, price]) => `<span class="chapter-receipt-row"><span><strong>${name}</strong><small>${detail}</small></span><b>${money.format(price)}</b></span>`).join('');
      total.textContent = money.format(totalPrice());
      chapterFiveReceipt.addEventListener('click', () => {
        const moved = chapterFiveReceipt.getAttribute('aria-expanded') !== 'true';
        chapterFiveReceipt.setAttribute('aria-expanded', String(moved));
        chapterFiveReceipt.classList.toggle('is-moved', moved);
        photos.classList.toggle('is-revealed', moved);
        photos.setAttribute('aria-hidden', String(!moved));
        action.textContent = moved ? 'Select to return receipt' : 'Select to move receipt aside';
      });
    }
    const expectation = main.querySelector('#expectation-checkbox');
    if (expectation) {
      const release = main.querySelector('#expectation-release');
      const position = main.querySelector('#final-position');
      const updateExpectation = () => {
        const released = !expectation.checked;
        release.classList.toggle('is-released', released);
        position.hidden = !released;
      };
      expectation.addEventListener('change', updateExpectation);
      updateExpectation();
    }
    const showSurvey = main.querySelector('#show-survey-results');
    if (showSurvey) {
      const argument = main.querySelector('#inequality-argument');
      const results = main.querySelector('#survey-results');
      const returnButton = main.querySelector('#return-to-argument');
      showSurvey.addEventListener('click', () => {
        argument.hidden = true;
        results.hidden = false;
        showSurvey.setAttribute('aria-expanded', 'true');
        requestAnimationFrame(() => {
          results.classList.add('is-visible');
          results.focus({ preventScroll: true });
        });
      });
      returnButton.addEventListener('click', () => {
        results.classList.remove('is-visible');
        results.hidden = true;
        argument.hidden = false;
        showSurvey.setAttribute('aria-expanded', 'false');
        showSurvey.focus({ preventScroll: true });
      });
    }
  }

  function activateTab(active, tabs) {
    tabs.forEach(tab => {
      const selected = tab === active;
      tab.setAttribute('aria-selected', selected);
      tab.tabIndex = selected ? 0 : -1;
      document.querySelector(`#${tab.getAttribute('aria-controls')}`).hidden = !selected;
    });
  }

  function updatePressure() {
    const value = Number(document.querySelector('#pressure-slider').value);
    document.querySelector('#pressure-value').textContent = `${value}%`;
    const active = Math.round(value / 10);
    document.querySelector('#people').innerHTML = Array.from({length:10}, (_,i) => `<span class="person ${i < active ? 'active' : ''}"></span>`).join('');
    const message = value <= 20 ? 'Refusal feels ordinary; enhancement remains unusual.' : value <= 50 ? 'The options remain the same, but comparison begins.' : value <= 80 ? 'Declining may start to feel like accepting a disadvantage.' : 'A legally voluntary choice can feel socially compulsory.';
    document.querySelector('#pressure-message').textContent = message;
  }

  function renderReferences() {
    if (isSubmissionExcerpt) return routeTo('article/0');
    setPhase('editorial');
    setChrome('References', 100);
    main.innerHTML = `<section class="screen references-screen"><div class="shell"><p class="eyebrow">Research and transparency</p><h1>References</h1><p class="lede">The simulated service, prices, selection receipt, social-pressure slider, and future-child scene are fictional. Quantitative claims and named real-world examples are linked below.</p><div class="reference-list">${references.map(([name,title,url]) => `<article class="reference-item"><a href="${url}" target="_blank" rel="noreferrer">${name}</a><p>${title}</p></article>`).join('')}</div><div class="receipt-actions" style="margin-top:2rem"><button class="button secondary" id="back-conclusion" type="button">Return to conclusion</button><button class="button primary" id="restart" type="button">Revisit the experience</button></div></div></section>`;
    document.querySelector('#back-conclusion').addEventListener('click', () => routeTo(`article/${articlePages.length - 1}`));
    document.querySelector('#restart').addEventListener('click', () => routeTo('landing'));
  }

  function render() {
    const hash = window.location.hash.replace(/^#\/?/, '') || 'landing';
    closeContents();
    if (hash === 'landing') renderLanding();
    else if (hash === 'consultation') renderConsultation();
    else if (hash === 'receipt') renderReceipt();
    else if (hash === 'reveal') renderReveal();
    else if (hash === 'references') renderReferences();
    else if (hash.startsWith('article/')) renderArticle(Number(hash.split('/')[1]));
    else routeTo('landing');
    window.scrollTo(0, 0);
    requestAnimationFrame(() => main.focus({ preventScroll: true }));
  }

  const consentCheck = document.querySelector('#consent-check');
  const consentContinue = document.querySelector('#consent-continue');
  consentCheck.addEventListener('change', () => { consentContinue.disabled = !consentCheck.checked; });
  document.querySelector('#consent-form').addEventListener('submit', event => {
    if (event.submitter?.value === 'default') {
      if (!consentCheck.checked) { event.preventDefault(); return; }
      setTimeout(() => routeTo('consultation'), 0);
    }
  });

  const contentsPanel = document.querySelector('#contents-panel');
  const contentsButton = document.querySelector('#contents-button');
  const scrim = document.querySelector('#panel-scrim');
  const outlineItem = (number, title, subtitle) => `<span class="outline-item"><small>${number}</small><span>${title}<br><small>${subtitle}</small></span></span>`;
  document.querySelector('#contents-nav').innerHTML = (isSubmissionExcerpt ? `<p class="contents-note">This excerpt includes the simulation and Chapter one · 01 / 02. The remaining entries preview the complete project.</p>` : '') + `<a href="#landing"><small>00</small><span>The simulation<br><small>Fictional consultation</small></span></a>` + articlePages.map((p,i) => isSubmissionExcerpt && i > 0 ? outlineItem(String(i + 1).padStart(2,'0'), p.label, p.chapter) : `<a href="#article/${i}"><small>${String(i + 1).padStart(2,'0')}</small><span>${p.label}<br><small>${p.chapter}</small></span></a>`).join('') + (isSubmissionExcerpt ? outlineItem('13', 'References', 'Full project') : `<a href="#references"><small>13</small><span>References</span></a>`);
  function openContents() { contentsPanel.classList.add('open'); contentsPanel.setAttribute('aria-hidden','false'); contentsButton.setAttribute('aria-expanded','true'); scrim.hidden = false; document.querySelector('#contents-close').focus(); }
  function closeContents() { contentsPanel.classList.remove('open'); contentsPanel.setAttribute('aria-hidden','true'); contentsButton.setAttribute('aria-expanded','false'); scrim.hidden = true; }
  contentsButton.addEventListener('click', openContents);
  document.querySelector('#contents-close').addEventListener('click', closeContents);
  scrim.addEventListener('click', closeContents);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && contentsPanel.classList.contains('open')) closeContents(); });
  window.addEventListener('hashchange', render);
  render();
})();

