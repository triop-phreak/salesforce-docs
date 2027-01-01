---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 056ad2368e9658989599e4fd5673c1b8c99a1b3aaa1759045447f8deb69618ac
title: Work with Einstein Features for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_einstein_working_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_working_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63ea88bdbc67bb3218626fca7b14c6c991383b42592ee56282683a8e21ed1460
description: Use Einstein to automate IT service management tasks. Route incidents and problems, generate problem records, and draft change requests based on issues. Identify affected configuration items (CIs), and create structured knowledge articles to standardize and accelerate the resolution process.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Work with Einstein Features for IT Services

Use Einstein to automate IT service management tasks. Route incidents and problems, generate problem records, and draft change requests based on issues. Identify affected configuration items (CIs), and create structured knowledge articles to standardize and accelerate the resolution process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

- **[Assign Incidents Automatically to the Right Queue with Einstein](https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_inc_assign.htm&release=264.0.0&type=5)**  
    Speed up your IT managers' issue resolution time and assign incidents accurately with Einstein. Einstein uses the incident details and other insights from recent incidents to recommend the most suitable queue, even for incidents that are already assigned.
- **[Assign Problems Automatically to the Right Queue with Einstein](https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_prob_assign.htm&release=264.0.0&type=5)**  
    Use Einstein to reduce resolution time and route problems to the appropriate queue. Einstein uses problem details and insights from similar records to recommend a queue, even for problems that are already assigned.
- **[Create Problems Automatically from Incidents with Einstein](https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_prblm_creation.htm&release=264.0.0&type=5)**  
    IT fulfillers initiate can use Create Problem with Einstein action to efficiently generate a problem record from the related incident. Agentforce creates the draft problem record by analyzing the source incident and its associated data, including communication history, related tickets, and attached files. IT fulfillers can quickly review and save the problem.
- **[Create Change Requests Automatically from Incidents or Problems with Einstein](https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_create_chngereqst.htm&release=264.0.0&type=5)**  
    Use Einstein to generate change requests from incidents or problems. Einstein analyzes communication history, related tickets, attached files, and the source record to create a draft. Verify the details, and then save the record.
- **[Create and Edit IT Service Knowledge Articles with Einstein with Knowledge Creation Template](https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_knwldg_create_articles.htm&release=264.0.0&type=5)**  
    Create contextual knowledge articles from incident, problem, and change request records using generative AI. Reduce manual effort and standardize documentation by converting information from your IT service records into structured knowledge.
- **[Draft Knowledge Articles for IT Services with Knowledge Generation Template](https://help.salesforce.com/s/articleView?id=service.it_srvcs_knwldg_gen_draft_record.htm&release=264.0.0&type=5)**  
    Draft a knowledge article from an incident, problem, or change request by using an active Knowledge Generation prompt template. Start the draft from the Knowledge or Enterprise Knowledge component, or ask Agentforce to draft the article in a conversation, then review the generated article.
- **[Identify Affected Configuration Items for IT Service Records with Einstein](https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_assign_cis.htm&release=264.0.0&type=5)**  
    Einstein uses Data Cloud to identify configuration items (CIs) for incident, problem, and change request records. Use the Find Affected CIs action to analyze record descriptions, and get the ranked suggestions for affected CIs. These insights help find root cause of an issue, which reduces manual effort and accelerates resolution.