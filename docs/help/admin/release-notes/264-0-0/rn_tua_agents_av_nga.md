---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f47940cfd3408f124030b8cafe0ef748c0034aac40c10e064c64652e262d092
title: Step Up to the Next Generation of Conversational Analytics in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_agents_av_nga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_agents_av_nga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a22c39980c63fd729fc93c8885dad1fb919f3724bf343b4c14b7efd63b02ffe
description: If you're curious to try out Tableau Agent for conversational analytics in Tableau Next, now is a good time to start. Creating an agent based on the Analytics and Visualization V2 template in Agentforce Studio gives you an enhanced analytics experience, plus access to next-generation Agentforce technology and capabilities. Basing the agent on the Analytics and Visualization V2 template requires no additional set up steps in the Agentforce Builder—you automatically get the Data Analysis subagent and all of the capabilities required for conversational analytics.
products:
  - Cross Cloud
release: "264"
---
# Step Up to the Next Generation of Conversational Analytics in Tableau Next

If you're curious to try out Tableau Agent for conversational analytics in Tableau Next, now is a good time to start. Creating an agent based on the Analytics and Visualization V2 template in Agentforce Studio gives you an enhanced analytics experience, plus access to next-generation Agentforce technology and capabilities. Basing the agent on the Analytics and Visualization V2 template requires no additional set up steps in the Agentforce Builder—you automatically get the Data Analysis subagent and all of the capabilities required for conversational analytics.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions, and to Data 360.

**Who:** Admins, analysts, and developers who want to create agents for conversational analytics in Tableau Next.

**When:** Starting in October '26, admins must create and edit new agents based on the Analytics and Visualization V2 template in Agentforce Studio. The legacy V1 template is being deprecated, and agents based on the legacy V1 version of the template will stop working at the end of January 2027.

- In October '26, admins must use Agentforce Studio to create a new agent based on the Analytics and Visualization V2 template. The template now supports creating a custom agent by using Agent Script.
- Agents created before July '26 (based on the legacy template) will continue to work until the end of January 2027. If you are using a V1 agent, you should now provision a new agent Analytics and Visualization V2 template.
- Agents created between July '26 and October '26 based on the Analytics and Visualization V2 template will continue work. However, these agents can't be customized.

**Why:** Tableau Agent enabled for conversational analytics includes the following built-in capabilities: improved accuracy and consistency, more guided alternatives, more advanced reasoning, and a broader range of deep analysis.

- **Improved answer accuracy.** Agents produce more reliable and reasonable responses across a variety of question types. In addition the agent now enforces stronger adherence to business context and guidance.
- **Advanced reasoning and narrative generation**. The agent now provides more informative narratives and rationale behind its conclusions to help you understand the reasoning behind an answer. Responses include useful observations and high-level insights in addition to answers to questions.
- **Progressive reasoning updates**. As the agent thinks about your question, it provides transparent updates about its reasoning process.
- **Deeper context and memory for conversations**. Refine questions, refer to previous questions and answers in a session, or ask natural follow-up questions without having to remind the agent of the context. Conversations with the agent are more accurate and effective because the agent remembers you asked and manages context in back-and-forth conversation.
- **Guided alternatives**. When the agent can't answer a question directly, it suggests alternative questions or directions to support further exploration.
- **Metadata awareness and discoverability**. Users can ask the agent "What questions can you answer?" or "How is the ACV metric defined?" to better understand what data is available and how to query it. Users can ask the agent what data objects, fields, metrics, dimensions, and semantic definitions are available in the data.
- **Expanded visualization types**. In addition to bar charts, line charts, and table charts, the agent now supports donut charts, scatter plots, and heatmaps. Users can ask to change an existing visualization type for quick exploration of the same data through different perspectives without needing to re-ask a question.
- **Added question types**. Additional question patterns are now available in the agent, including:
    - **Composite questions**: Users can ask questions that require more complex queries and self joins to analyze similarities and gaps in the data. For example, "Which accounts have similar sales to ACME?"
    - **Period-over-period analysis**: Users can ask the agent to compare metrics across time periods, such as month over month, year over year, or year to date. For example, "What's the MoM change in closed opps in the last 6 months?"
    - **Top / bottom contributor analysis**: Users can ask the agent to identify leading or lagging segments driving performance. For example, "Which regions contribute most to the sales growth in the current quarter?"
    - **Statistical analysis**: Users can ask about distribution and statistical correlation. For example, “What’s the distribution of deal sizes for closed opportunities?”

Watch this 3-minute video to see how you can unlock enhanced conversational analytics with Tableau Agent in Tableau Next.

Additionally, in October '26 and later, advanced Tableau Next developers can further customize the out-of-the-box Tableau Agent by adding logic and additional subagents to achieve more complex goals.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Developers who want to customize the agent must always start with the pre-built agent functionality that comes with the Analytics and Visualization V2 template. When you create the agent, Agentforce provisions the new agent as a subagent in the new Agentforce Builder. Developers can then customize that agent. After an agent is customized, the admin and developer are responsible for testing and maintaining their custom agent.

**How**: Enhanced conversational analytics are available through agents based on the Analytics and Visualization V2 template in Tableau Next. For information on required permissions and detailed set up instructions, see [Set Up Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&language=en_US&type=5) and [Create a Tableau Agent for Conversational Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_data_analysis_subagent.htm&type=5&language=en_US) in Tableau Next help.

#### See Also

- [Set Up Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=tua_admin_enable_agentforce_templates.htm&language=en_US)
- [Create a Tableau Agent for Conversational Analytics in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_data_analysis_subagent.htm&language=en_US)
- [About Conversational Analytics in Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&language=en_US)
- [Plan Your Tableau Agent Implementation for Conversational Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_concierge_plan.htm&language=en_US)