const commonReading = {
  science: { label: "EEF Improving Secondary Science", url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/science-ks3-ks4" },
  feedback: { label: "EEF Teacher Feedback", url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/feedback" },
  behaviour: { label: "EEF Improving Behaviour", url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/behaviour" },
  metacognition: { label: "EEF Metacognition", url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition" },
  mastery: { label: "EEF Mastery Learning", url: "https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/mastery-learning" },
  cognitive: { label: "Ofsted Cognitive Science", url: "https://www.gov.uk/government/publications/review-of-research-series-cognitive-science-and-education" },
  ofstedScience: { label: "Ofsted Science Review", url: "https://www.gov.uk/government/publications/research-review-series-science" },
  send: { label: "EEF SEND in Mainstream Schools", url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/special-educational-needs-disabilities-send" }
};

const strategyData = {
  pillars: {
    "qe-foundations": {
      id: "qe-foundations",
      title: "QE Foundations",
      short: "Routines, climate, planning, motivation",
      intro: "The conditions that make ambitious science learning possible: secure routines, high expectations, rich curriculum planning, and a classroom climate where pupils can think hard.",
      subcategories: [
        {
          title: "High Quality Adaptive Teaching",
          why: "Plan for predictable barriers before the lesson, then adapt from live evidence rather than lowering the goal.",
          tricks: [
            "Write a barrier map for the lesson: vocabulary, prior knowledge, working memory load, practical access, and misconception risk.",
            "Prepare one core explanation and two scaffolds: a diagram, a sentence stem, or a partly completed worked example.",
            "Use hinge questions before independent work so support is triggered by evidence, not by labels.",
            "Keep the same learning intention for the class while varying route, time, prompts, or representations.",
            "Fade support visibly: remove word banks, reduce prompts, then ask pupils to explain without the scaffold."
          ],
          reading: [commonReading.science, commonReading.send, commonReading.metacognition]
        },
        {
          title: "Seating Plans",
          why: "A science seating plan protects attention, supports practical safety, and lets you engineer participation.",
          tricks: [
            "Seat for sightlines first: every pupil should see board, demo bench, teacher, and key visualiser work without twisting.",
            "Place pupils who need frequent cueing where proximity can be calm and private.",
            "Design practical groups with clear roles: equipment lead, recorder, safety checker, and explainer.",
            "Use assessment data to avoid accidental low-expectation clusters; mix so peer explanation is possible.",
            "Review the plan after two weeks using behaviour, participation, and book evidence."
          ],
          reading: [commonReading.behaviour, commonReading.send, commonReading.science]
        },
        {
          title: "Relentless Routines",
          why: "Predictable routines reduce cognitive load and free attention for difficult science content.",
          tricks: [
            "Use the same entry routine: retrieval on desks, equipment out, silent first two minutes.",
            "Teach the practical transition explicitly: collect, check, use, return, then reset benches.",
            "Use one attention signal and rehearse it until the response is automatic.",
            "Create a book routine for corrections: underline misconception, rewrite in green, add reason.",
            "Narrate desired learning behaviours briefly: tracking, annotating, rehearsing, checking units."
          ],
          reading: [commonReading.behaviour, commonReading.cognitive, commonReading.science]
        },
        {
          title: "Knowledge-Rich Planning and Sharing",
          why: "Science progress depends on secure, sequenced knowledge that pupils revisit until it becomes usable.",
          tricks: [
            "Identify the five non-negotiable ideas pupils must remember before planning activities.",
            "Plan backwards from exam-style or disciplinary tasks: what facts, models, maths, and vocabulary are needed?",
            "Share knowledge organisers as active study tools, not handouts: quiz, cover, explain, apply.",
            "Sequence abstract concepts through concrete examples, diagrams, verbal explanation, then symbolic notation.",
            "Make links explicit: particles to diffusion, energy stores to heating, enzymes to rate and shape."
          ],
          reading: [commonReading.science, commonReading.ofstedScience, commonReading.cognitive]
        },
        {
          title: "Engage and Motivate Pupils to Learn",
          why: "Engagement in science is strongest when pupils feel successful, see meaning, and are asked to think hard.",
          tricks: [
            "Begin with a question pupils can answer better by the end: why does ice cool a drink, or why does copper conduct?",
            "Use short demos to create a need for explanation, then return to the scientific model.",
            "Build success early with retrieval every pupil can access before increasing challenge.",
            "Connect content to authentic science, careers, health, climate, engineering, or local contexts.",
            "Use accountable talk: every discussion ends with a written scientific sentence or annotated diagram."
          ],
          reading: [commonReading.science, commonReading.metacognition, commonReading.ofstedScience]
        }
      ]
    },
    assessment: {
      id: "assessment",
      title: "Assessment",
      short: "Questioning, checks, diagnostics, response",
      intro: "Assessment should expose thinking, not just produce marks. These strategies help you find misconceptions early and adapt teaching while pupils are still learning.",
      subcategories: [
        {
          title: "Hinge Questions",
          why: "A good hinge question tells you whether to move on, reteach, or split the class for support.",
          tricks: [
            "Ask one multiple-choice question where every wrong answer represents a likely science misconception.",
            "Make all pupils commit at once with mini-whiteboards before discussing answers.",
            "Keep the question close to the learning intention: one concept, one decision.",
            "Plan the response in advance: reteach, model another example, or move to application.",
            "Ask pupils to explain why the tempting wrong answer is wrong."
          ],
          reading: [commonReading.science, commonReading.feedback, commonReading.cognitive]
        },
        {
          title: "Retrieval Checks",
          why: "Frequent low-stakes retrieval strengthens memory and reveals gaps before they become entrenched.",
          tricks: [
            "Use three retrieval zones: last lesson, last topic, and a prerequisite from much earlier.",
            "Include one application question so recall is linked to use, not just recognition.",
            "Ask for units, equations, or labelled diagrams where science precision matters.",
            "Correct immediately using show-call, self-marking, or model answers.",
            "Track class-level misses and reteach the pattern, not every individual error separately."
          ],
          reading: [commonReading.cognitive, commonReading.science, commonReading.metacognition]
        },
        {
          title: "Misconception Diagnostics",
          why: "Science misconceptions can survive fluent talk, so assessment needs to make pupils choose and justify.",
          tricks: [
            "Use diagnostic statements: true, false, or partly true, then require a reason.",
            "Ask pupils to draw particle, force, energy, or circuit models before seeing the teacher version.",
            "Compare two answers and ask which is more scientific and why.",
            "Collect three common errors after marking and use them as the next starter.",
            "Maintain a department misconception bank for each topic."
          ],
          reading: [commonReading.science, commonReading.ofstedScience, commonReading.feedback]
        },
        {
          title: "Summative Assessment That Feeds Forward",
          why: "Tests are more useful when they guide reteaching, curriculum adjustment, and pupil study habits.",
          tricks: [
            "Map questions to concepts before the test so analysis points to teachable gaps.",
            "Use whole-class feedback sheets with strengths, misconceptions, and next steps.",
            "Separate knowledge gaps from exam technique gaps in the review lesson.",
            "Require a correction task that changes future performance, such as a new parallel question.",
            "Compare results with prior topic dependencies to spot weak foundations."
          ],
          reading: [commonReading.feedback, commonReading.mastery, commonReading.science]
        },
        {
          title: "Pupil Self-Assessment",
          why: "Self-assessment works when pupils judge against clear criteria and then act, not when they simply rate confidence.",
          tricks: [
            "Give pupils a model answer and ask them to annotate success criteria before judging their own.",
            "Use confidence ratings only beside evidence: question score, explanation quality, or corrected work.",
            "Ask pupils to choose one revision action from a menu linked to the error type.",
            "Use redrafting for extended science explanations: claim, evidence, reasoning, vocabulary.",
            "End with a metacognitive prompt: what strategy helped, what failed, what will you try next?"
          ],
          reading: [commonReading.metacognition, commonReading.feedback, commonReading.science]
        }
      ]
    },
    "expert-instruction": {
      id: "expert-instruction",
      title: "Expert Instruction",
      short: "Explanation, modelling, practice, challenge",
      intro: "Strong science instruction makes invisible thinking visible: expert explanations, carefully chosen examples, guided practice, and purposeful challenge.",
      subcategories: [
        {
          title: "Clear Explanations",
          why: "Science explanations need precise language, sequenced ideas, and checks for understanding.",
          tricks: [
            "Script the first two sentences of a difficult explanation to avoid vague language.",
            "Use one diagram while explaining; avoid competing slides, speech, and handouts.",
            "Name the abstract idea, show a concrete example, then return to the abstraction.",
            "Pause after each step and ask pupils to complete a sentence or label a diagram.",
            "Revisit key words in context: force, energy, rate, model, proportional, valid."
          ],
          reading: [commonReading.science, commonReading.cognitive, commonReading.ofstedScience]
        },
        {
          title: "Modelling and Worked Examples",
          why: "Worked examples reduce unnecessary load so pupils can focus on the structure of scientific thinking.",
          tricks: [
            "Think aloud while solving: what you notice, what you ignore, and why.",
            "Use faded examples: complete model, partly completed model, independent attempt.",
            "Compare two worked examples that look different but share the same principle.",
            "Model extended answers with claim, evidence, reasoning, and key vocabulary highlighted.",
            "For calculations, annotate units and substitutions before pupils touch the calculator."
          ],
          reading: [commonReading.cognitive, commonReading.science, commonReading.feedback]
        },
        {
          title: "Questioning for Thinking",
          why: "Questioning should sample all pupils, reveal reasoning, and push explanations deeper.",
          tricks: [
            "Use cold call after private thinking time so everyone prepares an answer.",
            "Ask follow-ups: how do you know, what is the evidence, what would change your answer?",
            "Use no-opt-out kindly: return to a pupil after peer or teacher support.",
            "Balance recall, process, and transfer questions within the lesson.",
            "Ask pupils to improve another answer using more precise science vocabulary."
          ],
          reading: [commonReading.science, commonReading.behaviour, commonReading.metacognition]
        },
        {
          title: "Guided Practice",
          why: "Pupils need enough supported rehearsal before independent work, especially with equations, graphs, and explanations.",
          tricks: [
            "Use I do, we do, you do, but check the we do stage before releasing pupils.",
            "Ask pupils to rehearse one step at a time on mini-whiteboards.",
            "Sequence practice from near examples to far examples.",
            "Circulate with one target in mind, such as axis labels or particle language.",
            "Stop the class for a two-minute micro-model when the same error appears repeatedly."
          ],
          reading: [commonReading.mastery, commonReading.feedback, commonReading.science]
        },
        {
          title: "Challenge and Depth",
          why: "Challenge is not more work; it is richer thinking about the same important science.",
          tricks: [
            "Ask pupils to explain exceptions, limitations, or boundary conditions of a model.",
            "Use compare-and-contrast prompts: diffusion versus osmosis, series versus parallel.",
            "Include transfer questions that apply the concept in a new context.",
            "Ask high attainers to generate examples, non-examples, and misconceptions.",
            "Use disciplinary challenge: evaluate method, improve validity, or critique evidence."
          ],
          reading: [commonReading.science, commonReading.ofstedScience, commonReading.metacognition]
        }
      ]
    },
    "adaptive-teaching": {
      id: "adaptive-teaching",
      title: "Adaptive Teaching",
      short: "Scaffolds, SEND, vocabulary, access",
      intro: "Adaptive teaching keeps ambition high while changing support. It is especially powerful when it anticipates SEND needs, language demands, and working-memory limits.",
      subcategories: [
        {
          title: "Scaffolding Without Lowering Demand",
          why: "Scaffolds should help pupils reach the same scientific idea, then be removed.",
          tricks: [
            "Offer sentence stems for reasoning, then ask pupils to rewrite without the stem.",
            "Use partially labelled diagrams before pupils draw and label independently.",
            "Break multi-step practical analysis into collect, calculate, compare, conclude.",
            "Provide word banks that include distractors so pupils still think carefully.",
            "Plan the point where the scaffold disappears before the lesson starts."
          ],
          reading: [commonReading.send, commonReading.metacognition, commonReading.science]
        },
        {
          title: "SEND-Informed Science Access",
          why: "Many pupils need explicit support with language, attention, processing, equipment, or sensory demands.",
          tricks: [
            "Pre-teach essential vocabulary with images, examples, and non-examples.",
            "Chunk practical instructions and keep them visible during the task.",
            "Use dual coding carefully: one image and one explanation, not decorative overload.",
            "Give pupils a predictable role in practical work to reduce social and executive load.",
            "Check EHCP and pupil passport advice against actual lesson barriers."
          ],
          reading: [commonReading.send, commonReading.behaviour, commonReading.science]
        },
        {
          title: "Vocabulary and Reading",
          why: "Science vocabulary is dense, abstract, and often has everyday meanings that mislead pupils.",
          tricks: [
            "Teach morphology: photosynthesis, exothermic, hydrocarbon, electrolysis.",
            "Flag everyday versus scientific meanings, such as work, power, model, and theory.",
            "Use short disciplinary reading with a purpose: find evidence, define, compare, evaluate.",
            "Ask pupils to say new words aloud before writing them in explanations.",
            "Require vocabulary in complete sentences rather than isolated definitions."
          ],
          reading: [commonReading.science, commonReading.ofstedScience, { label: "EEF Scientific Vocabulary Blog", url: "https://educationendowmentfoundation.org.uk/news/unlocking-the-language-of-science-strategies-for-teaching-scientific-vocabulary" }]
        },
        {
          title: "Flexible Grouping",
          why: "Grouping should change according to evidence and task purpose, not fixed labels.",
          tricks: [
            "Use temporary groups after a hinge question: reteach, guided practice, independent stretch.",
            "Pair pupils for explanation only after individual thinking time.",
            "Assign roles in practical work so participation is equitable and safe.",
            "Avoid permanent bottom groups; rotate support when evidence changes.",
            "Use short teacher-led clinics for the exact misconception a small group shares."
          ],
          reading: [commonReading.mastery, commonReading.send, commonReading.feedback]
        },
        {
          title: "Support for Working Memory",
          why: "Complex science tasks can overload pupils before the concept has been learned.",
          tricks: [
            "Keep essential information visible: equation triangle, method steps, key diagram.",
            "Remove decorative slides and unnecessary written copying during explanations.",
            "Teach one new representation at a time before asking pupils to translate between them.",
            "Use checklists for practical method and graph drawing until routines are secure.",
            "Automate basics through retrieval so working memory is available for reasoning."
          ],
          reading: [commonReading.cognitive, commonReading.science, commonReading.send]
        }
      ]
    },
    feedback: {
      id: "feedback",
      title: "Feedback",
      short: "Actionable, timely, manageable, precise",
      intro: "Feedback improves learning when it is specific, understood, and acted on. It should clarify the gap and give pupils time to close it.",
      subcategories: [
        {
          title: "Whole-Class Feedback",
          why: "Whole-class feedback is efficient when many pupils share similar strengths or misconceptions.",
          tricks: [
            "Record three strengths, three misconceptions, and one model answer while sampling books.",
            "Start the feedback lesson with a common error for pupils to diagnose.",
            "Use live modelling to improve one answer rather than writing the same comment repeatedly.",
            "Give pupils a specific improvement task linked to the class pattern.",
            "Check the improvement with a parallel question before moving on."
          ],
          reading: [commonReading.feedback, commonReading.science, commonReading.mastery]
        },
        {
          title: "Live Feedback",
          why: "Feedback during learning can prevent errors from being rehearsed.",
          tricks: [
            "Circulate with a narrow focus: one concept, one skill, or one presentation feature.",
            "Use coded prompts in margins, then ask pupils to correct before you explain.",
            "Stop for a whole-class reset when the same error appears in several books.",
            "Praise precise science decisions, not vague effort alone.",
            "Ask pupils to verbalise the correction before writing it."
          ],
          reading: [commonReading.feedback, commonReading.behaviour, commonReading.science]
        },
        {
          title: "Feedback Pupils Can Act On",
          why: "Feedback is only useful when pupils know what to do next and have time to do it.",
          tricks: [
            "Use one improvement target at a time: vocabulary, calculation, graph, method, or reasoning.",
            "Avoid comments that pupils cannot act on, such as 'be more detailed'.",
            "Give a model, a prompt, or a question that moves the work forward.",
            "Build improvement time into the lesson plan, not as an optional extra.",
            "Ask pupils to write what changed and why it improved the science."
          ],
          reading: [commonReading.feedback, commonReading.metacognition, commonReading.science]
        },
        {
          title: "Peer and Self Feedback",
          why: "Peer feedback works best with clear criteria, models, and teacher training.",
          tricks: [
            "Use success criteria generated from a model answer before pupils review peers.",
            "Ask pupils to find evidence first, then suggest one improvement.",
            "Restrict peer comments to task and process, not personal judgement.",
            "Use paired verbal rehearsal before written redrafting.",
            "Collect one improved example to show the class what effective response looks like."
          ],
          reading: [commonReading.feedback, commonReading.metacognition, commonReading.science]
        },
        {
          title: "Feedback for Practical Science",
          why: "Practical feedback should improve scientific thinking, not just tidy presentation.",
          tricks: [
            "Feedback on one disciplinary focus: variables, measurement, uncertainty, graphing, or conclusion.",
            "Ask pupils to improve the method before repeating or evaluating the practical.",
            "Use photographs of equipment setup to diagnose procedural errors.",
            "Model conclusions using data, not memory of the expected result.",
            "Ask what the evidence can and cannot show to develop evaluation."
          ],
          reading: [commonReading.science, commonReading.feedback, commonReading.ofstedScience]
        }
      ]
    },
    "new-updates": {
      id: "new-updates",
      title: "New Updates",
      short: "Weekly CPD and research archive",
      intro: "A weekly board for newer CPD, research, guidance, and department discussion items. Use the history buttons to go back to previous weeks.",
      maintenance: "To add a weekly update, edit data.js in the GitHub repository and add a new week at the top of the weeks array with a label, shortLabel, and update items. Prioritise EEF, STEM Learning, Ofsted/GOV.UK, subject associations, universities, learned societies, and high-quality peer-reviewed or evidence-review sources.",
      weeks: [
        {
          label: "Week beginning 6 July 2026",
          shortLabel: "6 Jul 2026",
          updates: [
            {
              type: "EEF guidance update",
              title: "Metacognition and Self-Regulated Learning, second edition",
              why: "EEF published a second edition on 13 November 2025, with practical tools for planning, monitoring, evaluating, modelling, and scaffolding pupil thinking.",
              departmentUse: "Use in science lessons for independent problem solving, revision routines, practical planning, exam-question debriefs, and modelling how expert scientists monitor their reasoning.",
              url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition"
            },
            {
              type: "Science CPD watchlist",
              title: "STEM Learning Secondary Science CPD",
              why: "STEM Learning remains one of the strongest UK sources for subject-specific science CPD, courses, resources, and professional networks.",
              departmentUse: "Check half-termly for biology, chemistry, physics, practical work, leadership, technician, SEND, and early-career teacher CPD opportunities.",
              url: "https://www.stem.org.uk/secondary-science"
            },
            {
              type: "Research and blogs",
              title: "EEF latest news and blogs",
              why: "EEF publishes updates, blogs, implementation resources, and announcements that often translate research into classroom practice.",
              departmentUse: "Use as a department meeting standing item: one colleague brings a new EEF post and explains whether it changes planning, assessment, feedback, or routines.",
              url: "https://educationendowmentfoundation.org.uk/news"
            },
            {
              type: "Science subject report",
              title: "Finding the optimum: science subject report",
              why: "Ofsted's subject report is useful for discussing strengths and common weaknesses in science curriculum and implementation.",
              departmentUse: "Use as a department audit prompt alongside book looks, assessment analysis, practical work planning, and pupil voice.",
              url: "https://www.gov.uk/government/publications/finding-the-optimum-the-science-subject-report"
            }
          ]
        },
        {
          label: "Week beginning 29 June 2026",
          shortLabel: "29 Jun 2026",
          updates: [
            {
              type: "Science curriculum evidence",
              title: "Ofsted science research review",
              why: "The review summarises evidence on high-quality science curriculum, assessment, pedagogy, practical work, and school systems.",
              departmentUse: "Use for curriculum sequencing, practical work quality assurance, subject knowledge discussion, and department self-evaluation.",
              url: "https://www.gov.uk/government/publications/research-review-series-science"
            },
            {
              type: "Evidence source",
              title: "Evidence Based Education",
              why: "A respected source for professional learning around assessment, responsive teaching, and the Great Teaching Toolkit evidence review.",
              departmentUse: "Useful for refining assessment practice, questioning, formative assessment, and department CPD cycles.",
              url: "https://evidencebased.education/"
            },
            {
              type: "Feedback evidence",
              title: "EEF Teacher Feedback to Improve Pupil Learning",
              why: "EEF guidance remains a key evidence base for feedback that is specific, timely, manageable, and acted upon.",
              departmentUse: "Use to review whole-class feedback, live marking, redrafting time, and feedback policies that affect workload.",
              url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/feedback"
            }
          ]
        },
        {
          label: "Week beginning 22 June 2026",
          shortLabel: "22 Jun 2026",
          updates: [
            {
              type: "SEND evidence",
              title: "EEF SEND in Mainstream Schools",
              why: "This guidance supports inclusive high-quality teaching, explicit instruction, scaffolding, cognitive strategies, and flexible grouping.",
              departmentUse: "Use for science-specific barrier planning, practical access, vocabulary support, and scaffolds that do not lower expectations.",
              url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/special-educational-needs-disabilities-send"
            },
            {
              type: "Behaviour evidence",
              title: "EEF Improving Behaviour in Schools",
              why: "Strong routines, relationships, and targeted support make it easier for pupils to think hard in science.",
              departmentUse: "Use to review entry routines, practical transitions, attention signals, seating plans, and learning behaviours.",
              url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/behaviour"
            },
            {
              type: "Challenge and questioning",
              title: "Bloom's Taxonomy - Vanderbilt CFT",
              why: "A clear reference for planning different levels of cognitive demand in questions and learning objectives.",
              departmentUse: "Use when designing challenge questions, retrieval tasks, extended explanations, and assessment command-word practice.",
              url: "https://cft.vanderbilt.edu/guides-sub-pages/blooms-taxonomy/"
            }
          ]
        }
      ]
    },
    "cpd-links": {
      id: "cpd-links",
      title: "CPD Links",
      short: "Trusted external learning",
      intro: "Reliable, respected CPD and reading for science pedagogy, SEND, behaviour, challenge, metacognition, assessment, and cognitive science.",
      links: [
        { theme: "Science CPD", label: "STEM Learning Secondary Science", note: "Subject-specific courses, resources, and professional communities for UK science teachers.", url: "https://www.stem.org.uk/secondary-science" },
        { theme: "Broad CPD", label: "The National College", note: "Online CPD library for schools, including SEND, safeguarding, behaviour, curriculum, and leadership.", url: "https://nationalcollege.com/" },
        { theme: "Science evidence", label: "EEF Improving Secondary Science", note: "Practical evidence-based recommendations for KS3 and KS4 science.", url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/science-ks3-ks4" },
        { theme: "Instruction", label: "Rosenshine's Principles of Instruction", note: "Classic research-informed principles: review, small steps, questioning, modelling, guided practice.", url: "https://www.aft.org/ae/spring2012/rosenshine" },
        { theme: "Cognitive science", label: "Ofsted Cognitive Science Review", note: "A careful review of memory, attention, practice, retrieval, spacing, and limitations of evidence.", url: "https://www.gov.uk/government/publications/review-of-research-series-cognitive-science-and-education" },
        { theme: "Metacognition", label: "EEF Metacognition and Self-Regulated Learning", note: "Updated EEF guidance on planning, monitoring, evaluating, modelling, and scaffolding learning.", url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition" },
        { theme: "SEND", label: "EEF SEND in Mainstream Schools", note: "Evidence-based guidance for inclusive teaching, explicit instruction, cognitive strategies, and scaffolding.", url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/special-educational-needs-disabilities-send" },
        { theme: "Behaviour", label: "EEF Improving Behaviour in Schools", note: "Useful for routines, relationships, classroom norms, and targeted support.", url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/behaviour" },
        { theme: "Feedback", label: "EEF Teacher Feedback", note: "Guidance on feedback that is meaningful, manageable, motivating, and actionable.", url: "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/feedback" },
        { theme: "Assessment", label: "Evidence Based Education", note: "Assessment and responsive teaching CPD, including formative assessment and great teaching evidence.", url: "https://evidencebased.education/" },
        { theme: "Challenge", label: "Bloom's Taxonomy - Vanderbilt CFT", note: "Clear university guidance on cognitive demand, objectives, and question design.", url: "https://cft.vanderbilt.edu/guides-sub-pages/blooms-taxonomy/" },
        { theme: "Science review", label: "Ofsted Science Research Review", note: "Research summary on curriculum, assessment, pedagogy, practical work, and systems in science.", url: "https://www.gov.uk/government/publications/research-review-series-science" },
        { theme: "Physics", label: "Institute of Physics Education", note: "Physics teaching support, subject knowledge, CPD, and resources.", url: "https://www.iop.org/education" },
        { theme: "Chemistry", label: "Royal Society of Chemistry Education", note: "Chemistry education resources, teacher support, and subject-specific CPD.", url: "https://edu.rsc.org/" },
        { theme: "Biology", label: "Royal Society of Biology Education", note: "Biology education resources, careers context, and teacher-facing support.", url: "https://www.rsb.org.uk/education" }
      ]
    },
    "mr-forbes-evidence": {
      id: "mr-forbes-evidence",
      title: "Mr Forbes Evidence",
      short: "Upload evidence, files and reflections",
      intro: "A private browser-based evidence log for classroom examples, pupil work, lesson snapshots, and reflective notes linked to the five pillars."
    }
  }
};
