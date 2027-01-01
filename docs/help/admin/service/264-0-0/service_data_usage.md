---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efa2f0fe710ed13a474b5b9970f6620b91ea326b609f52e24340cb1738c1c7fa
title: Einstein and Data Usage in Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_data_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_data_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58a33dec5e3153d6163433e3ca2f6ccb03bc4ebce63c7fa852b217f6bf5641ab
description: As an Einstein customer, it’s important to know which data is used in Service Cloud.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Einstein and Data Usage in Service

As an Einstein customer, it’s important to know which data is used in Service Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

The table lists the customer data that’s submitted by the customer to Salesforce services as defined in the [Main Services Agreement (MSA)](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Salesforce_MSA.pdf).

The table also indicates which features use global models trained on customer data. These models look for aggregated trends across multiple Salesforce customers. If an Einstein feature uses a global model, the customer can opt out of the global model and have control over whether their data contributes to global models. For more information on how to control how your data is used, see [Manage Salesforce Access to Customer Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_consent_optout.htm&type=5&language=en_US).

To check which features are included in your license or edition, see [Einstein for Service](https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&release=264.0.0&type=5 "Save time and empower your service reps with powerful AI features. Build AI solutions for Service and give your reps real-time recommendations at every stage of the case cycle in your digital engagement channels. Explore the complete suite of Service AI capabilities and use these features to enhance service rep efficiency and deliver faster case resolutions.").

   
| Feature | Customer Data and Salesforce Objects used | Usage Data Used | Global Model Used |
| --- | --- | --- | --- |
| Agentforce Service Agent | MessagingSession, AgentWork, Conversation, and ConversationEntry | N/A | No |
| Agentforce Service Planner | Case, EmailMessage | N/A | No |
| Einstein Article Recommendations | Default model doesn’t use customer data. If enabled, customer-specific model uses Case, Article (Knowledge\_\_kav), and CaseArticle. | CandidateAnswer (stores all articles recommended), EinsteinAnswerFeedback (stores customer interaction with recommended articles such as clicks and hovers) | No |
| Einstein Bots (if NLP is enabled) | Utterances selected by customer. Object used: MlIntentUtterance | N/A | No |
| Einstein Case Classification | Case | N/A | No |
| Einstein Case Wrap Up | Case, LiveChatTranscript | N/A | No |
| Einstein Conversation Mining | Case, ConvReasonReportDefinition, ConvReasonReportSegmentDef, ConversationReason, ConversationReasonExcerpt, ConversationReasonGroup, EmailMessage, LiveChatTranscript | ConversationReasonExcerpt (stores ID's and indexes from LiveChatTranscript or EmailMessage), engagement data based on usage (such as opens, clicks, exits) in the setup flow and timestamps associated with them. | No |
| Einstein Knowledge Creation | Case, CaseComment, Email, KnowledgeArticle (Knowledge\_\_ka), KnowledgeArticleVersion (Knowledge\_\_kav), LiveChatTranscript, MessagingSession | N/A | No |
| Einstein Reply Recommendations | LiveChatTranscript, QuickText | MLRetrainingFeedback (stores recommendations displayed and customer interaction with recommended replies). For example, posted, edited, marked not helpful. | No |
| Einstein Service Replies for Chat | LiveChatTranscript, VoiceCall, Case, Knowledge, Email, MessagingSession, ConversationEntry | N/A | No |
| Einstein Service Replies for Email | Case, Knowledge, email | Feedback data provided by customers on emails. For example, thumbs up or down, comment. | No |
| Einstein Work Summaries | LiveChatTranscript, VoiceCall, Case, Knowledge, Email, MessagingSession, ConversationEntry | N/A | No |
| Field Service Einstein - Pre-Work Brief | Account, Case, Contact, Location, Pricebook2, Service Appointment, Service Contract, Work Order, Work Order Line Item, Work Plans, Work Step | N/A | No |