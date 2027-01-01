---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58f01e6040191135f4a8b6bde5caaa53d62c611906707d1ae5c802ce58f694ef
title: Agentforce Observability Tagged Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_agentforce_observability_tagged_dmos.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_tagged_dmos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e15eeb3409258a426a7ed432e41740f300811eb5e3471a8930fe6ce0f0c38b4d
description: Salesforce applies the Observability.Agentforce tag to data model objects (DMOs) that exist in the dataspace. Use the tag to grant access to Agentforce Observability data.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Observability Tagged Data Model Objects

Salesforce applies the Observability.Agentforce tag to data model objects (DMOs) that exist in the dataspace. Use the tag to grant access to Agentforce Observability data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

## About the Observability.Agentforce Tag

When you turn on Agentforce Observability, Salesforce adds the `Observability.Agentforce` tag during data kit provisioning or upgrade. The tag uses the Observability taxonomy and the Agentforce label. To view Observability data, create an Allow data access policy for objects with this tag. For setup steps, see [Set Up Agentforce Observability](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&release=264.0.0&type=5 "Turn on Agentforce Session Tracing, install Agent Analytics, and then turn on optional features only when you need them.").

Salesforce builds the tag from these sources.

- The Agentforce Analytics Foundations semantic model.
- Streaming field maps.
- The Feedback, RAG Quality Monitoring, and Agent Usage data kits.

An object can come from more than one source. Salesforce applies the tag only when the data model object exists in the dataspace. The tag doesn't include Voice Call, Tenant Consumption Insights, or custom data model objects.

## Tagged Data Model Objects

Labels match the names shown for the tag in the org. The Source column names each feature that supplies the object.

Data Model Objects with the Observability.Agentforce Tag  
| Data Model Object | Source |
| --- | --- |
| [AI Agent Action](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentactiondmo-dmo.html) | Agentforce Analytics Foundations |
| [AI Agent Generative AI Usage](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentgenerativeaiusagedmo-dmo.html) | Agentforce Analytics Foundations, Agent Usage |
| [AI Agent Interaction](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentinteractiondmo-dmo.html) | Agentforce Analytics Foundations, Streaming field maps |
| [AI Agent Interaction Message](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentinteractionmessagedmo-dmo.html) | Agentforce Analytics Foundations, Streaming field maps |
| [AI Agent Interaction Step](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentinteractionstepdmo-dmo.html) | Agentforce Analytics Foundations, Streaming field maps |
| [AI Agent Moment](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentmomentdmo-dmo.html) | Agentforce Analytics Foundations |
| [AI Agent Moment Interaction](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentmomentinteractiondmo-dmo.html) | Agentforce Analytics Foundations |
| [AI Agent Session](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessiondmo-dmo.html) | Agentforce Analytics Foundations, Streaming field maps |
| [AI Agent Session Log](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessionlogdmo-dmo.html) | Agentforce Analytics Foundations, Streaming field maps |
| [AI Agent Session Participant](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessionparticipantdmo-dmo.html) | Agentforce Analytics Foundations, Streaming field maps |
| [AI Agent Tag](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagenttagdmo-dmo.html) | Agentforce Analytics Foundations |
| [AI Agent Tag Association](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagenttagassociationdmo-dmo.html) | Agentforce Analytics Foundations, Streaming field maps |
| [AI Agent Tag Definition](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagenttagdefinitiondmo-dmo.html) | Agentforce Analytics Foundations |
| [AI Agent Tag Definition Association](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagenttagdefinitionassociationdmo-dmo.html) | Agentforce Analytics Foundations |
| [AI Agent Topic](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagenttopicdmo-dmo.html) | Agentforce Analytics Foundations |
| [AI Retriever Quality Metric](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-airetrieverqualitymetricdmo-dmo.html) | Agentforce Analytics Foundations, RAG Quality Monitoring |
| [Ai Agent Message Attachment](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentmessageattachmentdmo-dmo.html) | Streaming field maps |
| [Ai Agent Session Attachment](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessionattachmentdmo-dmo.html) | Agentforce Analytics Foundations, Streaming field maps |
| [Gen Ai Content Quality](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaicontentqualitydmo-dmo.html) | Agentforce Analytics Foundations, Feedback |
| [Gen Ai Content Quality Category](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaicontentqualitycategorydmo-dmo.html) | Agentforce Analytics Foundations, Feedback |
| [Gen Ai Feedback](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaifeedbackdmo-dmo.html) | Agentforce Analytics Foundations, Feedback |
| [Gen Ai Feedback Additional Info](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaifeedbackadditionalinfodmo-dmo.html) | Agentforce Analytics Foundations, Feedback |
| [Gen Ai Gateway Req Additional Info](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaigatewayrequestaddlinfodmo-dmo.html) | Feedback |
| [Ai Gateway Req Model Diagnostic](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aigatewayreqmodeldiagdmo-dmo.html) | Feedback |
| [Ai Gateway Req Obj Record Citation](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aigatewayreqobjrecctndmo-dmo.html) | Agentforce Analytics Foundations, Feedback |
| [Gen Ai Gateway Request](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaigatewayrequestdmo-dmo.html) | Feedback |
| [Ai Gateway Request Object Record](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aigatewayreqobjrecdmo-dmo.html) | Agentforce Analytics Foundations, Feedback |
| [Gen Ai Gateway Request Tag](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaigatewayrequesttagdmo-dmo.html) | Feedback |
| [Gen Ai Gateway Response](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaigatewayresponsedmo-dmo.html) | Feedback |
| [Gen Ai Response App Generation](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genairesponseappgenerationdmo-dmo.html) | Feedback |
| [Gen Ai Response Generation](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genairesponsegenerationdmo-dmo.html) | Agentforce Analytics Foundations, Feedback |
| [Bot](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-botdmo-dmo.html) | Agentforce Analytics Foundations |
| [Bot Version](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-botversiondmo-dmo.html) | Agentforce Analytics Foundations |
| [Telemetry Trace Span](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-telemetrytracespandmo-dmo.html) | Agentforce Analytics Foundations |