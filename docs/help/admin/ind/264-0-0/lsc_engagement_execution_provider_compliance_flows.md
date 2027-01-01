---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95ed004d731370871c7003534b7f0e4aa9ba9179505a78a88aa0ea4dc58c86d5
title: Provider Engagement Compliance Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_engagement_execution_provider_compliance_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50250661cff631f2741fb62d7f382b9fe3ec9df8c13186b082c896177bc03ce9
description: Salesforce provides pre-built flows to manage provider engagement compliance. Customize these flows to work with the feature. Make sure to add time details for the flows that require to be scheduled.
products:
  - Life Sciences
release: "264"
---
# Provider Engagement Compliance Flows

Salesforce provides pre-built flows to manage provider engagement compliance. Customize these flows to work with the feature. Make sure to add time details for the flows that require to be scheduled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Here’s the list of flows we ship with the product.

 
| Flow | Description |
| --- | --- |
| Update Assessment Task | Updates an assessment task for a provider engagement compliance cycle based on visit completion and preferred channel criteria. |
| Schedule Assessment Task Update | Updates assessment task records on a schedule by running a batch job. |
| Update Assessment Task On Visit Completion | Updates assessment task records for provider engagement compliance when a visit record is completed. |
| Manage Provider Engagement Compliance Action Plan Sharing | Shares provider engagement compliance action plans and the related provider engagement compliance cycles and assessment tasks. |
| Schedule Action Plan Sharing | Runs the Action Plan Share batch job on a specified schedule. |
| Manage Care Program Sharing | Shares care program records for a specified care program by using a differential compare-and-sync approach. |
| Schedule Care Program Sharing | Runs the care program sharing batch job on a specified schedule. |

Schedule a flow by cloning the flow, adding the time details, and then activating the flow. See [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)

Tip You can create a custom record trigger flow on the Provider Engagement Compliance Cycle object to set action plan status to Completed. See [Create a Record-Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.ls_create_record_triggered_flow.htm&type=5&language=en_US).