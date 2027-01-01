---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: cfb9342db71a865344abc8c84f6043f3412eb29c17a51db030574021cdcf442e
title: Fairness for the Agentic Enterprise
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/well-architected/guides/agentic-enterprise-fairness.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise-fairness.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: f0693656a05801a640f491a9725d9e5b571933c6f2c18ec14e5f744e4953a116
products:
  - Well-Architected Framework
  - Architect Site Content Repo
---
<img style="width:100%;margin:1rem 0" src="https://architect.salesforce.com/ns-assets/well-architected/agentic-enterprise-fairness-banner.png" alt="Fairness for the Agentic Enterprise">

## Overview

When autonomous agents make decisions affecting customers, employees, and communities, fairness becomes the architectural quality distinguishing responsible automation from harmful automation. Agentforce agents operating with limited human oversight perpetuate and amplify bias at unprecedented scale, turning individual discriminatory patterns into systemic inequity. Fairness in agentic systems is a first-class architectural concern on the Salesforce platform, which combines AI fairness, accessibility, human oversight, algorithmic accountability, and ethical governance into a unified architectural pillar.

This page addresses fairness challenges unique to agentic architectures. Core fairness principles, accessibility requirements, and ethical governance frameworks are covered in the [Fairness](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/fairness.html) pillar. Here we focus on autonomous agent considerations: bias detection for agents making consequential decisions and oversight patterns that aim to make accountability substantive rather than nominal, transparency that allows affected users to contest decisions, and platform capabilities like the Einstein Trust Layer that support responsible AI practice through data controls and audit logging.

## AI Fairness for Autonomous Agents

Agentforce agents learn patterns from training data, retrieval sources, and real-world interactions. When those sources contain bias reflecting historical discrimination or demographic imbalances, agents perpetuate that bias with algorithmic efficiency affecting thousands of users before humans detect the pattern.

### Bias Sources in Agent Systems

- **Foundation model bias:** Large language models (LLMs) are trained on internet-scale data containing societal biases around race, gender, age, disability, and other protected characteristics. These biases appear in agent responses even without explicit discriminatory instructions and are unlikely to be fully addressed through prompt engineering or testing alone; they reflect patterns partly inherent to internet-scaling training data. For example, an Agentforce hiring agent might describe leadership roles using masculine language patterns. Or, a service agent might respond differently to customers whose name signals non-majority ethnicity or gender–a representational quality issue that can affect the customer’s experience independent of any decision outcome.

Test agents systematically for demographic bias using diverse personas representing protected groups. Generate identical requests varying only demographic signals like names, locations, or communication styles. Compare agent responses across personas for quality differences, tone variations, and outcome disparities.

- **Training data representation gaps:** If your organization's historical customer relationship management (CRM) data underrepresents certain customer segments, Agentforce agents trained or grounded in that data will perform poorly for those segments. A lead scoring agent trained on ten years of opportunity data systematically undervalues prospects from geographies your sales team historically deprioritized, creating a feedback loop where algorithmic bias compounds human bias.

Before using Salesforce data for agent training or Retrieval-Augmented Generation (RAG) grounding, audit demographic representation. Identify underrepresented groups and assess whether representation gaps reflect legitimate business differences or historical discrimination. Reduce imbalances through data augmentation or explicit bias mitigation before deploying agents; some residual bias tends to remain and is typically managed through downstream monitoring and oversight rather than resolved pre-deployment.

- **Retrieval bias in RAG systems:** Agentforce agents using RAG ground responses in knowledge bases, Data 360 segments, and Salesforce records. When those retrieval sources contain biased content or vary in quality across demographic groups, the deployed agent can carry that bias into the experiences of affected users. To reduce this risk, audit retrieval sources before production as a best practice. A service agent that retrieves knowledge articles offering detailed troubleshooting for enterprise customers but only generic responses for small business customers will perpetuate service quality disparities, a fairness concern where customer tier correlates with protected characteristics.

Audit knowledge bases and retrieval sources for demographic representation gaps and quality disparities. Where gaps are hard to close, treat those limitations as guardrails on where the agent is a good fit. Make sure documentation quality, completeness, and accuracy are comparable across all customer segments. Include diverse representation in content examples rather than defaulting to majority-culture references that alienate underrepresented users.

- **Interaction pattern bias:** Agents may adapt behavior based on conversational cues that correlate with protected characteristics. Monitoring for this pattern is a common practice even after deployment, since some interaction dynamics emerge from user behavior not present in training data. Communication style, language complexity, and timing patterns can signal demographic information. An agent treating formal communication styles differently than casual styles may inadvertently discriminate based on cultural background, education level, or native language status.

Monitor agent interactions across demographic groups for behavior consistency. Analyze response length, detail level, politeness markers, and solution quality stratified by user characteristics. Disparities suggest interaction bias that warrants investigation.

- **Feedback loop amplification:** Agents influencing their own future training data create self-reinforcing bias. For example, a routing agent that assigns fewer high-value opportunities to certain sales territories generates less success data for those territories. That, in turn, lowers their predicted success probability, which further reduces future opportunity routing to them. Without intervention, this initial bias compounds over time.

Detect feedback loops by monitoring decision distribution changes over time. When certain demographic groups receive systematically fewer positive outcomes, investigate whether agent decisions are creating the disparity that justifies future adverse decisions. Break loops through human review of edge cases and periodic rebalancing.

### Multi-Agent Orchestration and Bias Compounding

When multiple Agentforce agents work together in orchestration chains, bias from one agent becomes input to downstream agents, creating compounding effects where small initial biases amplify into significant discriminatory outcomes.

- **Sequential agent chains:** When Agent A's output becomes Agent B's input, there's a risk that Agent A's biased decisions constrain Agent B's options in ways that perpetuate or amplify discrimination.

Consider a lead qualification orchestration:

1. Research Agent gathers customer intelligence from web sources and CRM history.
2. Scoring Agent assigns lead score based on Research Agent findings.
3. Routing Agent assigns lead to territory based on score.
4. Engagement Agent personalizes outreach based on all prior agent outputs.

When Research Agent systematically retrieves less comprehensive data for certain customer demographics (due to training data gaps or retrieval bias), Scoring Agent interprets incomplete information as negative signals. Routing Agent then assigns to lower-priority territory, and Engagement Agent provides less personalized outreach. The compounding effect creates service quality disparities far exceeding any individual agent's bias.

- **Parallel agent consensus:** Patterns where multiple agents independently analyze the same input and results are aggregated provide bias amplification opportunities when agents share training data or foundation models.

If five agents independently score a lead but all share biased training data or foundation model biases, consensus doesn't correct bias–it simply validates it. "Five agents agreed" offers false confidence in discriminatory outcomes when all five share the same systematic bias.

**Mitigation strategies for orchestration bias:**

- **Agent output auditing at each stage:** Log complete inputs and outputs for every agent in orchestration chains. When bias is detected in final outcomes, trace backward through the chain to identify which agent introduced bias and at what stage amplification occurred.

Build CRM Analytics dashboards that show decision distributions at each orchestration stage broken down by demographics. Identify where in the chain disparities emerge or expand.

- **Diversity in agent training and prompting:** Diversity reduces correlated errors, making bias amplification less likely. When using multi-agent consensus patterns, maximize diversity:
  - Different foundation models where commercially feasible and supported, such as through Bring Your Own LLM (BYOLLM) configurations.
  - Different retrieval sources across agents.
  - Different prompt engineering approaches.
  - Different confidence threshold calibrations.
- **Human review at inflection points:** Identify stages in orchestration where decisions significantly narrow downstream options. Insert human review at these inflection points even if individual agent confidence is high. Orchestration creates emergent effects that individual agent confidence scores don't capture.
- **Fairness metrics per orchestration stage:** Don't just measure fairness of final outcomes. Calculate demographic parity, equal opportunity, and disparate impact at each stage in the chain.

If Stage 1 shows 90% demographic parity, Stage 2 shows 85%, Stage 3 shows 78%, and Stage 4 shows 70%, each stage appears acceptable in isolation but compounds to unacceptable final disparity. Stage-wise metrics catch compounding before it produces discriminatory outcomes.

- **Circuit breakers for orchestration failures:** Configure orchestration logic to halt and escalate to humans when:
  - Any agent confidence falls below threshold even if downstream agents are confident.
  - Output distribution changes significantly between orchestration stages.
  - Decision chain encounters data not represented in training or validation sets.
  - The user explicitly questions or challenges intermediate decisions.

Multi-agent orchestration enables sophisticated reasoning but creates opaque decision chains where accountability diffuses and bias compounds. Architectural attention to stage-wise fairness monitoring and strategic human oversight prevents orchestration from becoming bias amplification machinery.

### Fairness Metrics for Agent Decisions

Before deploying any Agentforce agent making consequential decisions about users, calculate fairness metrics across demographic groups. Make fairness evaluation a mandatory deployment gate equivalent in authority to security review.

- **Demographic parity:** Positive outcome rates must be approximately equal across protected demographic groups. If an agent approves service requests for Group A at 60% rate but Group B at 40% rate, demographic parity is violated. Demographic parity is appropriate when there is no legitimate reason for outcome rate differences across groups.

Calculate demographic parity by dividing the population into demographic segments, measuring positive outcome rates per segment, and comparing rates across segments. Document parity gaps with named approvers and rationale.

- **Equal opportunity:** True positive rates stay comparable across groups. Agents identify qualified individuals equally well regardless of demographic characteristics. A predictive model recognizes creditworthy applicants at similar rates across protected groups when underlying creditworthiness is similar.

Equal opportunity is often the more appropriate metric than demographic parity for decisions about individual qualifications, where base rates may legitimately differ. Monitor whether agents systematically miss qualified candidates from underrepresented groups. If there are still disparities after mitigation, the agent may not be a good fit for this use case.

- **Equalized odds:** Both true positive rates and false positive rates are equal across groups. This is a stringent definition that constrains both true positive and false positive rates across demographics. Equalized odds prevents both missed opportunities concentrating in specific groups and false accusations concentrating in specific groups.

Achieving equalized odds often requires separate decision thresholds per demographic group. In the United States, for employment-related decisions, adjusting scores or setting different cutoff scores by protected class is prohibited under [Title VII](https://www.eeoc.gov/statutes/title-vii-civil-rights-act-1964) (Civil Rights Act of 1964), so equalized odds cannot be pursued this way in hiring. In other contexts, and in other jurisdictions, it raises legal questions about explicit differential treatment, so consult legal counsel before implementing group-specific thresholds.

- **Disparate impact ratio:** The [four-fifths rule](https://www.ecfr.gov/current/title-29/section-1607.4) provides a screening threshold: If any group receives positive outcomes at less than 80% the rate of the highest-performing group, investigate for bias. A 75% ratio (for example, a 45% approval rate versus a 60% approval rate) falls below the four-fifths threshold and indicates potential discrimination requiring justification or mitigation.

Disparate impact analysis is standard in employment law and increasingly applied to AI systems. Where rations fall below 80%, document investigation and remediation steps; where remediation does not lift the ratio, teams may conclude the use case is not a good fit.

- **Individual fairness:** Similar individuals receive similar predictions regardless of group membership. Two customers with identical creditworthiness, purchase history, and engagement receive similar credit limit recommendations regardless of demographic differences.

Individual fairness is philosophically important but operationally challenging because "similarity" is subjective and context-dependent. Use individual fairness as a design principle guiding feature selection and testing rather than a strict mathematical constraint.

### Capturing Data for Bias Detection

Two platform capabilities capture data for bias detection. Once Einstein generative AI audit and feedback data collection is turned on, the Einstein Trust Layer records an audit trail in Data 360 for generative AI interactions, including Agentforce. The audit trail covers the prompts sent to the model, the responses returned, the grounding sources used, and trust signals such as toxicity scores. Agentforce Session Tracing records the step-by-step reasoning behind each decision. Together they provide data that supports bias detection and fairness monitoring; the interpretation of that data is human work, and typically calls for trained reviewers and dedicated time.

- **Response logging:** Trust Layer logs the prompts, model responses, and trust signals for every generative interaction. Use this data to analyze prediction distributions across demographic groups. Build CRM Analytics dashboards that compare approval rates, recommendation patterns, and risk scores by customer segment.

**Query Trust Layer logs regularly**: Use the following prompt: "Show me all high-value opportunity predictions in the last 30 days grouped by customer industry, region, and account size. Are prediction distributions consistent across segments or are certain segments systematically scored higher/lower?"

- **Reasoning trace capture:** For Agentforce agents, Agentforce Session Tracing records how the agent reached its decision, while the Trust Layer audit trail captures the prompts, responses, and grounding sources, including which knowledge articles and Salesforce records were retrieved. Review both when users report bias to understand which data sources, retrieval patterns, or reasoning steps may have introduced bias.

Reasoning traces make post-hoc fairness audits more granular and easier to perform than they were with traditional systems. Sample 100 agent decisions stratified by demographic group and have reviewers assess whether reasoning quality is comparable across groups.

- **Anomaly detection:** Configure alerts when agent decision patterns deviate significantly from baseline. If approval rates for a specific customer segment drop 20% week-over-week, trigger investigation. Sudden distribution shifts can indicate data quality issues, model drift, or emerging bias requiring immediate attention.

**Build custom monitoring to alert on fairness signals:** "Notify when Agentforce service agent average conversation length for any customer segment exceeds 1.5x the overall average for three consecutive days." Length disparities may indicate certain groups receiving less effective service.

- **Fairness dashboard templates:** Build reusable CRM Analytics dashboard templates tracking fairness metrics for common agent use cases. Include demographic parity calculations, equal opportunity metrics, disparate impact ratios, and trend charts showing metric evolution over time. Share templates across agent development teams standardizing fairness monitoring.

### Bias Mitigation Strategies

When bias is detected, apply mitigation at the appropriate stage based on root cause.

- **Pre-processing data interventions:** Correct bias at the data level before agent training or RAG indexing. Oversample underrepresented demographic groups in training data ensuring balanced representation. Synthesize additional data for underrepresented groups using techniques like Synthetic Minority Oversampling Technique (SMOTE) when real data is insufficient. Note that SMOTE interpolates numeric, tabular features, so it applies to structured CRM training data, not the unstructured text used for RAG grounding.

Audit Salesforce CRM data for demographic gaps before using it for model training. If historical opportunity data overrepresents certain customer types, rebalance training sets or use sampling weights preventing agents from learning that overrepresentation as a decision signal.

- **In-processing algorithm constraints:** Apply fairness constraints during model training that optimize for both accuracy and equity simultaneously. This may reduce raw accuracy 2-3% while dramatically improving fairness across groups. Where you control model training, fairness-constrained training is often the most effective mitigation approach.

For Agentforce agents using foundation models where you cannot modify training, constrain agent behavior through system prompts: "Treat all customer demographics with equal professionalism and detail. Provide explanations of comparable length and quality regardless of customer communication style or background."

- **Post-processing threshold adjustment:** Where it is lawful, adjusting decision thresholds per demographic group can equalize outcome rates after model training. For example, an approval agent might apply an 80% confidence threshold for one group and a 75% threshold for another to offset underlying model bias. Anti-discrimination law heavily constrains this technique, and some jurisdictions prohibit it outright for certain decisions (see below).

Threshold adjustment is controversial because it explicitly treats groups differently, and anti-discrimination law in many jurisdictions restricts or prohibits it. In the United States, for employment-related decisions it is prohibited outright: Title VII (Civil Rights Act of 1964) bars adjusting scores or using different cutoff scores by protected class, and no amount of documented justification makes the practice lawful. Other jurisdictions impose their own constraints, so confirm the rules that apply to your users. Where the practice is permitted, document legal justification when implementing group-specific thresholds and validate that thresholds improve fairness without creating other discriminatory effects.

- **Proxy feature detection and removal:** Identify features that correlate with protected characteristics and serve as indirect discrimination mechanisms. Common proxies include:
  - **Zip code** proxies for race, ethnicity, and income level.
  - **Name patterns** proxy for gender and ethnicity.
  - **Communication timing** proxies for religion and caregiving responsibilities.
  - **Device type** proxies for income level.
  - **Territory assignment** may proxy for demographic composition.

Calculate correlation coefficients between all model features and protected characteristics. For highly correlated features, evaluate whether legitimate predictive value justifies inclusion or whether alternative features could provide similar prediction without proxy effects.

## Human Oversight for Agent Decisions

Agentforce agents can operate with human oversight designed to make review substantive rather than nominal. The appropriate oversight level depends on decision stakes, reversibility, and regulatory requirements.

### Human-in-the-Loop for High Stakes

Route consequential decisions through human review before execution. Whether a decision is high-stakes enough to warrant human review is a risk-based judgment: weigh the severity of the potential harm and the likelihood of that harm occurring. Consequential decisions often arise within regulated domains such as healthcare, financial services, and the public sector, but they arise outside them too. Common high-stakes contexts include:

- **Employment decisions** – Hiring, promotion, termination, compensation, performance reviews.
- **Credit and financial services** – Credit approvals, limit changes, account closures, pricing.
- **Healthcare** – Diagnosis suggestions, treatment recommendations, coverage decisions.
- **Legal rights** – Contract interpretation, dispute resolution, access to services.
- **Housing** – Tenant screening, lease approvals, eviction recommendations.

Design Agentforce agents in these contexts to analyze, recommend, and prepare decisions while requiring human approval before execution. Position agents as decision support tools augmenting human judgment, not autonomous decision-makers that replace humans.

### Confidence-Based Escalation

Configure confidence thresholds that trigger human review based on agent uncertainty:

- **High confidence (\>90%)** – Agent proceeds autonomously with full audit logging.
- **Moderate confidence (70-90%)** – Agent recommends with human review before action.
- **Low confidence (\<70%)** – Agent defers entirely to human with context summary.

Calibrate thresholds using production data. A "70% confidence" prediction succeeds approximately 70% of the time when validated. Miscalibrated confidence scores undermine trust in escalation mechanisms.

Test calibration by sampling agent decisions at each confidence band and calculating actual success rates. If "high confidence" decisions succeed only 75% of the time, recalibrate thresholds or improve model confidence estimation.

### Time-Bounded Escalation

If Agentforce cannot resolve a request within defined limits, escalate to humans. Check that the escalation destination has capacity to help–routing to overloaded queues does not reduce harm.

Set escalation triggers:

- **Conversation turns** – After 5-7 turns without resolution, escalate.
- **Elapsed time** – After 10 minutes without resolution, escalate.
- **User sentiment** – When a user expresses frustration, escalate.
- **Repetition detection** – When an agent repeats the same response, escalate.

Configure Omni-Channel to route escalated cases to appropriate skill-based queues with full conversation context. Train human agents to handle escalations efficiently without requiring users to repeat information already provided to the agent.

### Override Mechanisms with Rationale

Enable authorized humans to override any Agentforce decision at any point with documented rationale. Overrides serve multiple purposes:

- **Error correction:** Humans correct agent mistakes that would harm users or violate policy. Override capability provides a safety valve for autonomous systems operating in complex environments where edge cases are unavoidable.
- **Bias detection:** If humans override Agentforce denials more frequently for certain demographics than others, investigate both possibilities: the agent may be systematically disadvantaging that group and humans may be correcting it, or overriders may be introducing new bias. The first pattern points to reviewing the agent; the second to reviewer training.
- **Agent improvement:** Overrides with rationale become training data for agent improvement. Sample overridden decisions and analyze why humans disagreed with agents. Incorporate override patterns into prompt refinement or model retraining.
- **Accountability:** Overrides assign accountability. The human overriding an agent decision assumes responsibility for that decision's outcomes. Clear accountability prevents diffusion of responsibility where everyone assumes the AI is accountable and no one takes ownership.

### Accountability Assignment

Assign accountability before deployment, not after incidents occur:

- **Model owner:** The data science lead accountable for model fairness, accuracy, and behavior. Approves deployments, responds to fairness alerts, authorizes updates. The model owner is a named individual documented in architecture decision records.
- **Decision owner:** Product owner accountable for choosing to deploy AI for specific use case and for real-world impact on customers. The decision owner cannot delegate accountability to AI systems.
- **Appeal authority:** The ethics review board or designated team handles appeals from users who believe agent decisions were unfair. Appeal processes must be accessible, timely, and empowered to reverse agent decisions.
- **Audit authority:** The compliance team that conducts periodic audits validating agents operate within fairness parameters and can suspend agents failing standards pending remediation.

Document all roles with names, not just titles, ensuring accountability persists through organizational changes.

## Transparency and Explainability

When Agentforce agents make decisions affecting users, those users deserve understandable explanations proportional to the decision's impact.

### Explanation Levels

Architect multiple explanation layers serving different audiences:

- **User-facing explanations:** Plain language reasoning comprehensible without technical expertise. "Your service request requires manager approval because the requested amount ($12,000) exceeds your authorization limit ($10,000). Manager approval typically completes within 24 hours, or within your agreed service-level agreement (SLA)."
- **Business explanations:** Operational users see key decision factors with business context. "Lead score: 73/100. Primary positive factors: Company size (500 employees), Active website engagement (12 visits in 30 days), Industry match (SaaS). Primary negative factors: No MQL engagement, Outside target region."
- **Technical explanations:** Data scientists see model details: feature weights, confidence calibration, model version, training date, input distributions. Technical explanations support debugging and bias investigations.
- **Audit explanations:** Compliance teams see complete decision traces: model version, exact input values at decision time, all data sources consulted, reasoning trace, configuration state. Audit explanations support regulatory investigations and fairness audits requiring precise reconstruction.

### Reasoning Traces and Audit Trails

Agentforce Session Tracing records the step-by-step reasoning behind agent decisions, while the Einstein Trust Layer captures the prompt-and-response audit trail, including grounding sources. Together they let you provide transparency at appropriate detail levels:

- **Real-time transparency:** When Agentforce makes a decision, display summary reasoning to users: "I recommended Product A based on your purchase history (3 similar purchases), current promotion (20% off), and inventory availability (in stock, ships tomorrow)."
- **On-demand detailed explanation:** Provide the "Why did you recommend this?" link, enabling users to view complete reasoning, including all knowledge articles retrieved, Salesforce records consulted, and decision logic. Detailed explanations build trust and enable users to identify errors or bias.
- **Historical reconstruction:** When users challenge past decisions weeks or months later, retrieve session reasoning traces and the Trust Layer audit history enabling precise explanation of historical decisions. Historical reconstruction supports appeals and regulatory investigations.
- **Aggregate pattern analysis:** Sample reasoning traces stratified by demographic groups to analyze whether decision quality is consistent. Review 100 traces from each customer segment and assess whether reasoning depth, source quality, and logic are comparable across groups.

### Confidence Communication

Display prediction confidence in user-appropriate terms avoiding raw probability scores users misinterpret.

Instead of "73% confidence," communicate confidence as:

- **High confidence** – "I'm confident this recommendation is appropriate based on similar cases."
- **Moderate confidence** – "This recommendation is likely appropriate, but manager review is recommended."
- **Low confidence** – "This situation is unusual. I'm escalating to a specialist who can provide better guidance."

Explain what confidence level means for reliability: "High confidence recommendations are correct approximately 95% of the time based on historical validation."

For moderate or low confidence decisions, explain what additional review will occur: "Because this request falls outside our standard parameters, it will be reviewed by a senior specialist with approval typically completing within 24 hours, or within your agreed service-level agreement (SLA)."

### Counterfactual Explanations

When appropriate, show users what would change the outcome. Counterfactuals empower users to improve outcomes through specific actions rather than just informing them of decisions already made.

For example: "Your lead score would increase with verified employment information (+8 points) and additional credit references (+5 points). Providing this documentation would move your application to the priority review queue."

Counterfactuals are powerful transparency mechanisms but require careful design. Avoid providing counterfactuals that encourage gaming the system or that inadvertently reveal protected characteristics as decision factors. "Your application would score higher if you were 10 years younger" is illegal discrimination, not helpful transparency.

### AI Disclosure

In some jurisdictions, clear disclosure that users are interacting with a bot is a legal requirement, not only a design best practice. Clearly indicate when users interact with Agentforce agents rather than human agents. Disclosure must be prominent and continuous, not buried in terms of service or shown only once at interaction start.

Display persistent visual indicators:

- Agent avatar clearly marked "AI Assistant".
- Header showing "You're chatting with an Agentforce service agent".
- Option to "Connect with human agent" visible throughout the conversation.

Disclosure respects user autonomy enabling informed choice about interaction mode. Users who prefer human interaction must have that option without friction or service quality penalties.

## Algorithmic Accountability

Salesforce platform capabilities like Event Monitoring and Field Audit Trail, which predate agentic AI, extend algorithmic accountability to the decisions individual agents make.

### Immutable Audit Trails

- **Event Monitoring for agent actions:** Event Monitoring captures agent data access, API calls, and system changes with Salesforce-controlled integrity. Stream Event Monitoring logs to external SIEM for long-term retention and tamper evidence meeting regulatory requirements for consequential decisions.

Configure Event Monitoring to track:

- API event logs showing agent system interactions
- Login events for agent service accounts
- Report exports when agents access bulk data
- **Field Audit Trail for AI-influenced data:** Standard field history retains data changes for 18 months (24 months via the API). Field Audit Trail lets you keep field history indefinitely—archiving it after up to 18 months, then retaining the archived data until you delete it—supporting long-term fairness audits and regulatory investigations. Enable Field Audit Trail on the objects that store or are influenced by agent decisions, choosing from the standard objects Field Audit Trail supports plus any custom objects with field history tracking enabled (up to 200 fields per object).

For credit decisions, employment decisions, and other high-stakes use cases, multi-year retention may be a regulatory requirement. Retention periods vary by regime. Confirm the applicable requirement for your use case.

- **Shield Event Monitoring for highest stakes:** Shield Event Monitoring provides enhanced audit capabilities with structured event fields and integration with compliance reporting tools. Event Log File data is retained for one year by default for both Event Monitoring and Shield customers. Use Shield for highest-stakes agent decisions where audit trail integrity is critical.

### Decision Reconstruction Capability

Store sufficient information to reconstruct any historical agent decision precisely:

- **Model version:** Record which model version (foundation model, prompt version, fine-tuned model ID) made each decision. Model versions change frequently and produce different outputs. Precise version tracking enables root cause analysis when bias is discovered.
- **Input feature values:** Store exact input values at decision time, not current values which may have changed. Input snapshots let you test whether a decision would be different with current data, or confirm the original decision was correct given information available at the time.
- **Configuration state:** Record thresholds, business rules, and parameter settings active at decision time. Configuration changes affect outcomes. Configuration history enables determining whether decision drift reflects model changes or configuration changes.
- **Environmental context:** Capture relevant context: user identity, timestamp, conversation history, session context. Context affects agent behavior and must be preserved for accurate reconstruction.

### Continuous Fairness Monitoring

Bias detection must be continuous, not one-time validation before deployment. Agents evolve through prompt updates, foundation model version changes, and shifting data distributions.

- **Fairness metric dashboards:** Build CRM Analytics dashboards tracking fairness metrics from Einstein Trust Layer logs. Monitor demographic parity, equal opportunity, and disparate impact ratios continuously. Configure alerts when metrics breach defined thresholds.

Create a dashboard showing:

- Decision distribution by customer demographic segments (bar charts)
- Fairness metrics over time (trend lines with alert thresholds)
- Disparate impact ratio calculations with four-fifths rule indicator
- Top predictors contributing to decisions, where the underlying model exposes them
- Override rate by demographic group
- **Distribution shift detection:** Monitor agent input distributions for changes indicating potential fairness issues. If the demographic composition of users receiving agent decisions shifts significantly from training data demographics, model fairness may degrade.

Alert when input distributions change: "Customer segment distribution for Agentforce lead routing has shifted 15% toward Enterprise in the last 30 days. Review whether routing logic remains fair for SMB customers now receiving different service patterns."

- **User feedback integration:** Enable users to report perceived bias through accessible mechanisms. User reports surface qualitative issues quantitative metrics miss.

Add "Report Concern" option to Agentforce chat interface. Route reports to ethics review board with complete conversation context. Track reports in a custom object with a required investigation workflow and documented resolution.

### External Audit Support

Design agent architectures anticipating external audits by regulators, civil rights organizations, or customers requiring algorithmic accountability demonstrations.

- **Export capabilities:** Build export functionality enabling compliance teams to extract complete decision datasets with demographic stratification for external auditor review. Exporters must respect data privacy regulations while providing sufficient transparency for fairness validation.
- **Audit documentation:** Maintain current documentation:
  - Agent purpose and intended use cases.
  - Training data demographics and known limitations.
  - Fairness metrics calculated pre-deployment and in production.
  - Bias mitigation strategies applied.
  - Human oversight configurations.
  - Monitoring approach and alert thresholds.
  - Accountability assignments (model owner, decision owner, appeal authority).
- **Algorithmic impact assessments:** Before deploying agents making consequential decisions, conduct impact assessments evaluating potential positive and negative effects across stakeholder groups. Impact assessments demonstrate due diligence and proactive risk management valued by regulators.

## User Agency and Consent

Users retain meaningful control over how Agentforce affects their experience.

### Consent for Agent Interactions

- **Opt-in for consequential agents:** Agents making decisions significantly affecting users require explicit opt-in rather than being active by default. Credit decision agents, employment screening agents, and service eligibility agents activate only after users consent, with a clear understanding of how the agent will affect them.
- **Granular consent:** Enable consent per agent use case rather than blanket AI consent. A customer might consent to Agentforce service agents while declining Agentforce sales agents. Architecture that supports use-case-level consent tracking is one input; testing and periodic audit of the enforcement logic help confirm that consent gates hold in practice.
- **Dynamic consent for new capabilities:** When deploying new Agentforce capabilities that affect existing users, proactively seek consent for new use cases rather than relying on original consent that did not contemplate specific applications. Each materially new agent capability affecting users triggers a consent check with a clear explanation.
- **Consent withdrawal with immediate effect:** Enable users to withdraw consent at any time with immediate cessation of agent processing. Withdrawing consent must be as easy as granting it, with no support contacts or bureaucratic process required.

### Control Over Agent Behavior

- **Preference management:** Enable users to configure agent behavior within defined bounds:
  - Communication style (concise vs. detailed explanations).
  - Proactiveness level (only respond when asked vs. proactively suggest).
  - Escalation preference (prefer AI resolution vs. prefer human quickly).

Store preferences in User record custom fields. Reference preferences in agent system prompts: "User prefers detailed explanations. Provide comprehensive responses with supporting reasoning."

- **Human handoff on demand:** Provide persistent "Connect with human agent" option throughout Agentforce interactions without requiring users to complete agent interactions or explain why they prefer humans.

Configure immediate handoff routing: When user selects "Human agent," route to Omni-Channel with full conversation context and priority flag indicating user preference. No degraded service or wait time penalties apply for choosing human interaction.

- **Transparency indicators:** Clearly mark agent interactions with persistent visual indicators enabling users to maintain awareness of interaction mode. Users who forget they're interacting with agents may have unrealistic expectations or perceive deception when limitations surface.

## Non-Discrimination in Agent Design

Design agents that produce equitable outcomes across protected demographic groups through intentional architectural choices.

### Protected Characteristic Independence

Agents making consequential decisions must not discriminate based on protected characteristics (including, race, gender, age, disability, religion, national origin, or sexual orientation) unless legally justified for specific purposes like disability accommodations.

- **Feature auditing:** Review all data sources used in agent reasoning for protected characteristic content. CRM data, Data 360 segments, and knowledge bases may contain demographic information that agents shouldn’t consider for certain decisions.

Remove or mask protected characteristics from agent inputs when those characteristics are not legally justified for the decision type. For credit decisions, exclude disability status, as it’s irrelevant. For disability accommodation requests, disability status is essential and must be included.

- **Prompt engineering for non-discrimination:** Include explicit non-discrimination instructions in agent system prompts:

"You are a customer service agent. Treat all customers with equal professionalism regardless of their name, location, communication style, or any other characteristic. Provide recommendations of equal quality and detail to all customers. Never make assumptions about customers based on demographic characteristics."

- **Testing with demographic personas:** Before production deployment, test agents with diverse personas representing protected groups. Generate identical requests varying only demographic signals (including names suggesting different ethnicities, locations suggesting different regions, and communication styles suggesting different education levels).

Compare agent responses across personas for quality, length, professionalism, and outcomes. Differences indicate bias requiring mitigation.

### Service Quality Equity

Monitor Agentforce service quality across customer demographics ensuring comparable experiences:

- **Resolution rate by segment:** Calculate first-contact resolution rates stratified by customer segment. If Enterprise customers achieve 75% resolution while SMB customers achieve 55% resolution, investigate whether knowledge base quality, agent training, or product capabilities differ by segment.
- **Response quality by segment:** Sample agent conversations across segments and have reviewers assess response quality on consistent dimensions: accuracy, completeness, professionalism, helpfulness. Inter-rater reliability testing makes sure reviewers apply consistent standards.
- **Escalation rate by segment:** Track how frequently agents escalate to humans stratified by customer demographics. Higher escalation rates for certain segments indicate agents are less effective for those users, creating service quality disparities.
- **Satisfaction by segment:** Survey users from all demographic groups and compare satisfaction scores. Overall high satisfaction may mask poor experiences for minority groups drowned out by majority satisfaction.

### Accessibility in Agent Experiences

Agentforce interfaces must be accessible to users with disabilities meeting [WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA standards. Reference the [Salesforce Lightning Design System](https://www.lightningdesignsystem.com/2e1ef8501/p/355656-patterns) component and pattern libraries for reusable, accessible Agentforce components and design patterns. These patterns make agent experiences accessible, consistent and learnable.

- **Screen reader compatibility:** Lightning messaging components providing Agentforce chat interfaces include baseline accessibility when used as designed. Custom chat implementations require manual accessibility implementation:
- Semantic HTML structure with proper landmarks
- ARIA live regions announcing new messages
- Keyboard navigation through message history
- Clear focus indicators on interactive elements

Test with JAWS, NVDA, and VoiceOver screen reader assistive technology throughout development, not just automated scanning.

- **Cognitive accessibility:** Agent responses use plain language for general audiences. Avoid jargon and provide glossaries for unavoidable technical terms. Structure long responses with headings and use bulleted or numbered lists to aid comprehension where appropriate.
- **Language equity:** Agentforce supports multiple languages per agent type; configure additional languages in the agent's language settings and Translation Workbench, and check the supported-language list for your agent type. Validate response quality is comparable across languages through native speaker evaluation, not just automated metrics that miss cultural nuance.

For business-critical use cases serving diverse language populations, configure language-specific handling (language variables, localized prompts, and knowledge article filtering by language) and validate quality per language rather than relying solely on foundation model cross-lingual transfer, which may provide degraded quality for lower-resource languages.

## Summary: Fairness Implementation Roadmap

Implement fairness for Agentforce in phases aligned with agent deployment maturity.

**Phase 1: Foundation (Before Any Production Agents)**

- Establish ethics review board with enforcement authority
- Document accountability assignments (model owner, decision owner, appeal authority)
- Enable Einstein Trust Layer audit capture
- Configure Event Monitoring for agent actions
- Create baseline fairness monitoring dashboards in CRM Analytics
- Define mandatory deployment gates: data audit, fairness metrics, impact assessment

**Phase 2: First Production Agent**

- Conduct comprehensive impact assessment for use case
- Audit training/RAG data for demographic representation
- Calculate fairness metrics across demographic groups
- Implement human oversight pattern (human-in-the-loop, confidence escalation, or time-bounded)
- Configure bias reporting mechanism for users
- Document model version, configuration, and decision reconstruction approach

**Phase 3: Continuous Monitoring**

- Monitor fairness dashboards weekly, investigating threshold breaches within 24 hours (or your organization's agreed response SLA)
- Conduct monthly override pattern analysis identifying systematic issues
- Review user bias reports weekly with documented investigation outcomes
- Perform quarterly comprehensive fairness audits for high-stakes agents
- Update documentation as agents evolve through prompt updates or model changes

**Phase 4: Scaling and Governance**

- Create reusable fairness dashboard templates for common agent types
- Build agent decision reconstruction tooling enabling compliance team self-service
- Standardize consent management patterns across all new agents
- Implement automated fairness regression testing in CI/CD pipelines
- Schedule semi-annual external fairness audits by third parties
- Maintain regulatory monitoring and adapt to active and emerging obligations, including the [EU AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) (phasing in through 2025-2027), state laws, and sector regulations.

Fairness is a core architectural concern for agentic systems on the Salesforce platform. Organizations designing Agentforce with fairness as a first-class architectural concern position themselves ahead of regulatory requirements while building solutions all users can trust and use effectively. The platform capabilities exist. The question is whether architects will use them.


<p align="center"><a href="https://docs.google.com/forms/d/e/1FAIpQLScacjCLn1mSuhkcjsaqqhDZv36Dw1R-LD8QV1k-i5s5mSjeXQ/viewform">Share your feedback on the Well-Architected Framework.</a></p>
