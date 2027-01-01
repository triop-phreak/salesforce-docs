---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 368c099261fe414dcb18e5b007dec6f3d44e081df8b07fb6af6cbd2cc7f2295e
title: Collections and Recovery Assistance Subagent Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/agent_ref_collections_topics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_topics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fb43ac970bcbb1cbb472deac4a4407342819760dd1c7643f396fe00efe34f7e
description: The Collections and Recovery Assistance template includes a set of subagents available out of the box in the asset library.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Collections and Recovery Assistance Subagent Reference

The Collections and Recovery Assistance template includes a set of subagents available out of the box in the asset library.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections and Recovery Assistance both for employees and customers. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

- **[Subagent: Promise-to-Pay Agreements](https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_topics_promise_to_pay.htm&release=264.0.0&type=5)**  
    Helps collections specialists to gather the payment plan details. Creates a payment schedule according to the user’s inputs, and sends an email to the user with the promised payment details.
- **[Subagent: Payment Link for Collection Plan](https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_topics_payment_link.htm&release=264.0.0&type=5)**  
    Helps collections specialists to gather the collection plan and any other relevant information, such as an email address. Generates a payment link and sends it to the customer via email if an email address is available. If there's no email address available, provides the payment link details to the user who triggered this action.
- **[Subagent: Case Management for Collection Plan](https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_topics_case_management.htm&release=264.0.0&type=5)**  
    Interacts with the user to select the current status of the collection plan and provides an option to create a new case. If the user chooses to create a new case, asks the user to enter details, such as the case type, subtype, owner, and priority. Creates the corresponding case and collection event records. Checks if the case is eligible for legal proceedings and if it does, creates the corresponding case proceeding and case proceeding participant records.
- **[Subagent: Call Script for Collections](https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_topics_call_script.htm&release=264.0.0&type=5)**  
    Gets recent voice call records and their transcripts, truncates the combined transcript text to a predefined character length, and provides the summary to the user. Also, gathers notes associated with the collection plan, combines note titles and text previews, truncates this combined text to a predefined length, and provides the summary to the user. Compiles a call script for collections specialists for their next customer conversation.