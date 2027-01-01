---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffd9262ba8783b4a0c1087bced66724aec2e798630765fbd31d61ba6408521c2
title: Flows to Create Client Relationship and Interaction Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_einstein_summaries_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_einstein_summaries_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e9c2019a8e905cf6a17e8b218f631bf82ce87e51a56b47eb7458f81ab985992
description: Use Relationship Summary to help your relationship managers reduce the overhead of manually checking the latest updates. When new Case or Opportunity records are added to an account, or when new interactions are added to Opportunity records, relationship managers can get the latest relationship summary. When new interaction records are added to the account plan objective after the last interaction summary generation, relationship managers can refresh the interaction summary. If they’re unsatisfied with the response, they can ask Einstein to rewrite the draft.
products:
  - Financial Services
release: "264"
---
# Flows to Create Client Relationship and Interaction Summaries

Use Relationship Summary to help your relationship managers reduce the overhead of manually checking the latest updates. When new Case or Opportunity records are added to an account, or when new interactions are added to Opportunity records, relationship managers can get the latest relationship summary. When new interaction records are added to the account plan objective after the last interaction summary generation, relationship managers can refresh the interaction summary. If they’re unsatisfied with the response, they can ask Einstein to rewrite the draft.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have FSC Sales &amp; Service license or the FSC Sales license and Einstein for Sales Add-On enabled</td></tr></tbody></table>

This table lists the flows that generates output text when triggered by prompt templates used in the Einstein Summaries for Business Relationship Plan.

  
| FLOW LABEL | DESCRIPTION | DEFAULT STATUS |
| --- | --- | --- |
| Refresh Interaction Summary | This screen flow triggers the underlying prompt template flow to retrieve the latest summary, and updates the Interaction Summary field in the Account Plan Objective record. | Active |
| Get Interaction Summary Details | This prompt flow retrieves the details of the last five interactions and interaction summary records related to the account plan objective, and sends the record details as prompt instructions to the related prompt template. | Active |
| Get Relationship Summary Details | This prompt flow retrieves the details of object records such as opportunities, cases, and the related interaction and interaction summary records, and sends the record details as prompt instructions to the related prompt template. | Active |

#### See Also

- [Flow Limits and Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations.htm&type=5&language=en_US)