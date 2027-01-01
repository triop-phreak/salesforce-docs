---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 019d34b1b209a70b71cf0ef978b52723278e7bd264fd6028d2fec5b80f70c1ac
title: Sales and Service Bundle Data Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_sales_service_bundle_data_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_sales_service_bundle_data_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c64e527c2aa617e5f1bac6a711ef81b7e3d92d2fa98266672bc3e46c04d3bb6e
description: Use the Sales Cloud and Service Cloud datasets to manage leads, track progress, and automate sales processes. Sales Cloud data is extracted from Salesforce standard objects, such as Account, Contact, and Lead. The Service Cloud dataset lets you engage your customers at the right time as they go through the support process. These data mappings relate to the Sales Cloud and Service Cloud bundles available for the Salesforce CRM connector.
products:
  - Data 360
release: "264"
---
# Sales and Service Bundle Data Mappings

Use the Sales Cloud and Service Cloud datasets to manage leads, track progress, and automate sales processes. Sales Cloud data is extracted from Salesforce standard objects, such as Account, Contact, and Lead. The Service Cloud dataset lets you engage your customers at the right time as they go through the support process. These data mappings relate to the Sales Cloud and Service Cloud bundles available for the Salesforce CRM connector.

The Sales Cloud and Service Cloud bundles automatically map Salesforce standard objects to mappings to Data Cloud standard data model objects (DMOs). You can view all the mappings by reviewing your data streams after the bundle is deployed. You can add or customize the data mappings. Identity resolution uses the DMOs to link multiple records into a unified customer profile.

## Objects and Associated Bundles

When ingesting a bundle, these source objects are automatically mapped to DMOs. Find information about individual fields and specific relationships in the reference link related to that object.

## Sales Cloud Bundle

  
| Source Object | Category | Mapping Reference |
| --- | --- | --- |
| Account | Profile | [Account Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_account.htm) |
| Contact | Profile | [Contact Mappings](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_contact.htm) |
| Lead | Profile | [Lead Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_lead.htm) |
| Opportunity | Other | [Opportunity Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_opportunity.htm) |
| Opportunity Contact Role | Other | [Opportunity Contact Role Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_opportunity_contact_role.htm) |
| User | Profile | [User Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_user.htm) |

## Service Cloud Bundle

  
| Source Object | Category | Mapping Reference |
| --- | --- | --- |
| Account | Profile | [Account Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_account.htm) |
| Agent Work | Engagement | [Agent Work Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_agent_work.htm) |
| Agent Work Skill | Other | [Agent Work Skill Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_agent_work_skill.htm) |
| Business Hours | Other | [Business Hours Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_business_hours.htm) |
| Case | Engagement | [Case Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_case.htm) |
| Case History 2 | Other | [Case History 2 Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_case_history_2.htm) |
| Contact | Profile | [Contact Mappings](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_contact.htm) |
| Email Message | Engagement | [Email Message Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_email_message.htm) |
| Group | Profile | [Group Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_group.htm) |
| Group Member | Profile | [Group Member Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_group_member.htm) |
| Service Presence Status | Other | [Service Presence Status Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_service_presence_status.htm) |
| Skill | Other | [Skill Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_skill.htm) |
| Survey | Other | [Survey Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_survey.htm) |
| Survey Invitation | Other | [Survey Invitation Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_survey_invitation.htm) |
| Survey Page | Other | [Survey Page Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_survey_page.htm) |
| Survey Question | Other | [Survey Question Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_survey_question.htm) |
| Survey Question Response | Other | [Survey Question Response Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_survey_question_response.htm) |
| Survey Response | Other | [Survey Response Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_survey_response.htm) |
| Survey Subject | Other | [Survey Subject Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_survey_subject.htm) |
| Survey Version | Other | [Survey Version Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_survey_version.htm) |
| User | Profile | [User Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_user.htm) |
| User Role | Profile | [User Role Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_user_role.htm) |
| User Service Presence | Other | [User Service Presence Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_cloud_user_service_presence.htm) |

## Conversation Mining Bundle

This bundle is used for Service Intelligence visualizations of contact center performance metrics.

  
| Source Object | Category | Mapping Reference |
| --- | --- | --- |
| ConversationReason | Other | [ConversationReason Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_ai_ConversationReason.htm) |
| ConversationReasonExcerpt | Other | [ConversationReasonExcerpt Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_ai_ConversationReasonExcerpt.htm) |
| ConversationReasonGroup | Other | [ConversationReasonGroup Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_ai_ConversationReasonGroup.htm) |
| ConversationReasonReportDefinition | Other | [ConversationReasonReportDefinition Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_ai_ConversationReasonReportDefinition.htm) |
| ConvReasonReportSegmentDefinition | Other | [ConvReasonReportSegmentDefinition Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_ai_ConvReasonReportSegmentDefinition.htm) |

## Digital Engagement Bundle

This bundle is used to access Digital Engagement channel data for Service Cloud Voice, Enhanced Chat, and enhanced third-party channels, such as Facebook Messenger, Apple Messages for Business, WhatsApp, and SMS. The data can be used via reports, dashboards, and APIs for insightful conversation analytics.

  
| Source Object | Category | Mapping Reference |
| --- | --- | --- |
| Conversation | Engagement | [Conversation Mapping](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-ai-conversation.html) |
| ConversationParticipant | Engagement | [Conversation Participant Mapping](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-ai-conversationparticipant.html) |
| MessagingSession | Engagement | [Messaging Session Mapping](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-messaging-session.html) |
| Participant | Other | [Participant Mapping](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-ai-participant.html) |
| VoiceCall | Engagement | [Voice Call Mapping](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-voice-call.html) |

## Knowledge Bundle

This bundle is used for Service Intelligence visualizations of knowledge article metrics.

  
| Source Object | Category | Mapping Reference |
| --- | --- | --- |
| CaseArticle | Other | [Case Article Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_case_article.htm) |
| DataCategory | Other | [Data Category Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_data_cat.htm) |
| DataCategoryGroup | Other | [Data Category Group Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_data_cat_group.htm) |
| Knowledge\_DataCategorySelection | Other | [Knowledge Data Category Selection Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_knowledge_dc_selection.htm) |
| Knowledge\_ka | Other | [Knowledge Article Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_ka.htm) |
| Knowledge\_kav | Other | [Knowledge Article Version Mappings](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_kav.htm) |
| LinkedArticle | Other | [Linked Article Mappings](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_linked_article.htm) |

Related the Knowledge bundle, the Knowledge Article Views Ingestion API ingests other knowledge article data and automatically maps it DMOs.

  
| Source Object | Category | Mapping Reference |
| --- | --- | --- |
| KnowledgeArticleEngagement | Other | [Knowledge Article Engagement Mappings](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_knowledge_article_engagement.htm) |

## Field Service Core Bundle

 
| Source Object | Category |
| --- | --- |
| Asset | Other |
| AssetWarranty | Other |
| AssignedResource | Other |
| ContractLineItem | Other |
| ProductConsumed | Other |
| ProductItem | Other |
| ProductRequest | Other |
| ProductRequestLineItem | Other |
| ProductRequired | Other |
| ProductServiceCampaign | Other |
| ProductServiceCampaignItem | Other |
| ProductTransfer | Other |
| ResourceAbsence | Other |
| ServiceAppointment | Other |
| ServiceContract | Other |
| ServiceResource | Other |
| ServiceTerritory | Other |
| ServiceTerritoryMember | Other |
| Shift | Other |
| WarrantyTerm | Other |
| WorkOrder | Other |
| WorkOrderLineItem | Other |
| WorkType | Other |

## Field Service Related Bundle

 
| Source Object | Category |
| --- | --- |
| Location | Other |
| Pricebook2 | Other |
| PriceBookEntry | Other |
| Product2 | Other |