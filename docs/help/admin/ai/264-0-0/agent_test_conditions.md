---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c01492a6d1deee11a62cfbbcca42136da8f0dd9040a640406d073b7e8de815a
title: Test Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_test_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_test_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1d566ff55fba79f39d3b402276214010c033fdc613f5a8ac1f19eebeb784938
description: The test conditions define your agent’s context. They set how much of a conversation the test covers, who plays the user and what they want, what your agent knows at the start, and whether your agent's actions run with live data or simulated data.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Test Conditions

The test conditions define your agent’s context. They set how much of a conversation the test covers, who plays the user and what they want, what your agent knows at the start, and whether your agent's actions run with live data or simulated data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

## Turns and Conversations

An agent test covers either a single turn or a full conversation. A turn is a single exchange where the user sends an utterance, and then your agent reasons and responds. A conversation is a series of turns, where each response shapes the following utterances.

Most agents need both scopes. Turn-level tests tell you whether a specific step works, and conversation-level tests tell you whether those steps add up to a good experience for the user. When a conversation-level test fails, find the turn where it went wrong and make it a turn-level test. Then refine your agent against that one step and confirm the fix before you rerun the conversation.

### Turn-Level Testing

A turn-level test evaluates the response to a single utterance, to check whether your agent handles a request correctly. When you preview a conversation, each message you send is a turn you can check. In a set of test cases, each test case is its own single utterance, and the utterances are usually generated from what you want to test. You can check many variations of a request at once and see how your agent handles the different ways users might ask for the same thing.

A turn can also depend on earlier turns, such as a follow-up question. When you chat with an agent in preview, those turns are the messages you've already exchanged. In a test case, you supply them as conversation history.

A turn-level test is useful to check that your agent chose the right subagent and action, retrieved the right knowledge, and reasoned correctly for a specific step.

### Conversation-Level Testing

A conversation-level test evaluates a whole conversation to check whether your agent got the user to their goal. When you preview, you act as the user. In a batch test, for each case a simulated user plays the customer and follows the scenario in the test case. Because the responses shape what the user says next, the conversation can take a different path each time. That's why the test evaluates the outcome rather than individual responses.

A conversation-level test is useful to check that your agent resolved a request, followed a multistep flow in the right order, and if your agent asked follow-up questions.

## Scenarios

A scenario describes the situation your agent responds to.

When you preview a conversation, the scenario is the one you have in mind as you act as the user. For a set of test cases, the scenario is defined in its settings, and the simulated user follows it.

Note that a scenario and a customer persona do different jobs. The scenario sets what the user wants and the facts of their situation, and the persona sets how they communicate. Keeping them separate means you can run the same scenario with different personas, or one persona across many scenarios.

### Write a Successful Test Scenario

When Testing Center generates test cases, it adds the scenario to the generation prompt. So, the test scenario you enter sets the focus for the whole set of test cases. A successful scenario describes what users ask for, in the terms they use. Because the conversation can take a different path each time, scenarios should focus on the situation instead of the steps you expect your agent to take or specific settings. The number of test cases, the subagents to test, the customer persona, and the success criteria, each have their own setting, so repeating them in the test scenario can create conflicts. A few complete sentences work best. To decide which scenarios to cover, see [Build an Agent Testing and Observability Plan](https://help.salesforce.com/s/articleView?id=ai.agent_test_prep.htm&release=264.0.0&type=5 "A test plan and a monitoring plan turn your definition of agent success into something measurable. The test plan helps identify regressions before they reach production and shows that the agent is ready for deployment. The monitoring plan helps you recognize and address areas for improvement after go-live.").

Test Scenario Examples  
| Do | Don't |
| --- | --- |
| Customers ask to return or exchange items they bought online, including orders past the 30-day return window and items bought on sale. | Generate 20 test cases for the Order Returns subagent. (This is set in the number of test cases.) |
| Customers ask about the status of their warranty claims, for example, “Is my claim approved yet?” and “Why was my claim denied?” | Test the agent on the Warranty\_Claim\_\_c object. |
| Customers ask how to set up and pair their headphones, based on the Getting Started and Bluetooth Troubleshooting articles. | Customers are frustrated and write in short messages. (That belongs in the customer persona.) |

## Simulated Users and Personas

In a set of test cases, you can define customer personas to shape how a simulated user communicates, so that your tests can mirror the people your agent actually talks to.

A simulated user follows the scenario in each test case and responds to the agent turn by turn, answering questions and reacting to what it says. A customer persona describes the user, instead of your agent. Your agent's own persona comes from its instructions.

A customer persona adds the conditions that make conversations more realistic, such as:

- Natural conversation flow, including topic changes and follow-up questions
- Verification issues, such as giving details that don't match the record or a missing order number
- Accents and phonetic spelling
- Background noise, for voice conversations

Without a customer persona, the simulated user is helpful, polite, and patient, and gives information when asked. That's the easiest customer your agent will meet, so a test without a persona is the gentlest version of that test. To learn how your agent handles a range of users, run the same test cases with more than one persona, or customize a persona that fits your customer base.

### Write a Successful Customer Persona Description

A persona description tells the simulated user how to behave. In Testing Center, there are four default personas: Default, Frustrated, Distracted, and Accent. When you customize a persona, your description replaces the default description, and it's added to the scenario of every test case that's generated with that persona.

Start from the default description, and describe how the user communicates:

- Tone. Friendly, patient, impatient, formal, or frustrated.
- Writing style. Plain language, industry terms, abbreviations, emojis, or typos.
- Level of detail. Whether the user gives everything up front or only answers what's asked.
- Reactions. How the user responds when the agent asks a question, asks for confirmation, or can't help.
- Change over the conversation. Whether the user's mood shifts, such as becoming frustrated after a few turns, and if they bring up new goals or issues.

Be specific, and keep the description about the user, instead of the [test scenario](https://help.salesforce.com/s/articleView?id=ai.agent_test_conditions.htm&release=264.0.0&type=5 "A scenario describes the situation your agent responds to."). “Gets frustrated if the agent repeats a question” gives the simulated user more to work with than “frustrated.” Start with a few clear traits, run your tests, and add detail only where the user doesn't behave the way you expect.

Persona Description Examples  
| Do | Don't |
| --- | --- |
| The customer is a busy small-business owner who writes short messages and skips greetings. They don't include an order number unless the agent asks. When the agent asks for verification details, they give one detail at a time. | The customer wants a refund for order 12345 because the blue jacket arrived damaged. |
| The customer is polite but gets frustrated if the agent repeats a question. If the agent can't help, they ask to speak to a person. | Test whether the agent escalates to a human when it can't help. |
| The customer types quickly on their phone, with short messages, little punctuation, and occasional typos and emojis. If the problem isn't solved after a few turns, their replies get curt. | The customer is a mobile user tracking a late delivery. |

Don't include real customer names or other personal data. Persona descriptions are processed through the Einstein Trust Layer, so Trust Layer protections and policies can apply. For more details, see [Trust and Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_trust.htm&release=264.0.0&type=5 "With Salesforce, it’s easy to build safe AI agents because agents are designed to help mitigate the risks associated with generative AI technology.").

### Your Agent's Persona

Your agent has a persona too: the personality it expresses, such as how formal it is, how much empathy it shows, and how long its responses are. You shape it through your agent's instructions and tone, and for voice agents, through preset personas. Because it's part of your agent, every test exercises it, whether you're previewing a conversation or running test cases. A persona can drift toward a neutral, generic voice over a long conversation or with a difficult user, so check how your agent sounds each time you change it. A customer persona that pushes back is a good way to find out whether your agent stays in character.

To design a persona for your agent, see [Agent Personas for Agentforce](https://www.salesforce.com/agentforce/personas/). To set it up, see [Define Agent-Level Instructions and System Messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&release=264.0.0&type=5 "Agent-level instructions provide your agent with guidance on how to interact in all situations, including any rules it should follow. Your agent sends system messages, such as welcome and error messages, when your users begins chatting with an agent and if they encounter system errors.") and [Update Language Settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&release=264.0.0&type=5 "Change the language and tone of your agent’s messages to better suit your company’s brand."), and for voice agents, [Select the Right Persona for Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_select_voice_persona.htm&release=264.0.0&type=5 "Selecting the right persona for your agent shapes how every call with your customers goes, so it's worth selecting deliberately rather than by first impression.").

## Context Variables

Context variables pass your agent the data it usually gets from the session or the channel, such as a contact ID, the user's verification status, or their language.

Your agent's instructions and actions can depend on these values, so a test that's missing them can fail for reasons that have nothing to do with how your agent reasons. When you preview a conversation, you set the values before you start and can follow how they change as the conversation goes.

To check how your agent handles different customers, run the same tests with different values, such as another language or a contact with no open cases.

## Live and Simulated Data

When your agent calls an action during a conversation, the action can run with live data from your org or with simulated data. Live data shows you what really happens in your org. Simulated data lets you check your agent's reasoning without changing anything.

### Live Data

When an action runs with live data, it runs the way it does in production. It reads and updates records in your org and calls any external services it depends on. Live data is the only way to see how your actions behave with real records, real response times, and real integrations. It also means that the conversation changes your data.

### Simulated Data

When an action runs with simulated data, the action itself doesn't run. Your agent receives simulated data in place of the action's output and continues the conversation as if the action had run. Nothing in your org changes, and no external services are called.

Your agent still reasons, selects subagents and actions, and responds the way it normally would. That makes simulated data a safe way to check your agent's logic, and you can repeat a conversation as often as you like.

### Mix Live and Simulated Data

You don't have to run every action the same way. You can run all your actions with live data, all with simulated data, or some with each. A mix lets you check the actions you care about against real data and keep everything else safe. For example, you can:

- Run lookup actions with live data, and run an action that sends an email or updates a record with simulated data
- Run a new or changed action with live data, and run the actions you've already validated with simulated data
- Run actions with simulated data when the services they call aren't available where you're testing

Use simulated data while you change how your agent reasons: when you edit instructions, add subagents or actions, or check a fix.

Use live data when you need to know how your agent behaves with real records and services. For example, use it before you deploy, after you change an action or integration, or when a result looks right with simulated data but you're not sure it will hold up. If a conversation with live data turns up a problem, switch back to simulated data to work out the fix without changing more data.