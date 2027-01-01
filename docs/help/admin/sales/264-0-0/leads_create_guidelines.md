---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2e575c6440621033c75d4cf98d9ffba2f8dc5f4f21e7afff5ad4fc53e4d5697
title: Guidelines for Creating Leads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_create_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_create_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 022828e4d06c4e93b73eea60b841c7fbbef4a8d7b7fee4d669e69501062f5f8a
description: Get some guidance when you manually create leads to track your prospects.
products:
  - Sales Cloud
release: "264"
---
# Guidelines for Creating Leads

Get some guidance when you manually create leads to track your prospects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales</td></tr></tbody></table>

- You can automatically assign the lead using the active lead assignment rule. To do so, select **Assign using active assignment rule** (Salesforce Classic only).
    
    If the active assignment rule assigns the lead to a queue, you must be a member of the queue or have View All Records permission for leads. If you don't assign the lead using an assignment rule, the lead belongs to you. If you automatically assign the new lead, the record type of the lead can change, depending on the behavior your admin specified for assignment rules.
- If you’re using the Apply Lead Assignment Rules invocable action on a record-triggered flow for a lead, and the flow is set to run immediately, select **Assign using active assignment rules** when creating or editing a lead (Salesforce Classic only).
- If your sales team uses divisions (Salesforce Classic only), the division of a new lead is automatically set to your default division, unless you manually select a different one.
- Your admin determines the default lead status for new leads.
- When you create a lead in Lightning Experience, the lead is:
    - Marked Read and doesn’t appear in the My Unread Leads list view. In Salesforce Classic, if you click **Save & New**, the lead is marked Unread.
    - Automatically updated, causing flows and Apex triggers that are configured to run when a lead is updated to fire.
- You can create a lead from the Potential Connections section of the Email Message home page.