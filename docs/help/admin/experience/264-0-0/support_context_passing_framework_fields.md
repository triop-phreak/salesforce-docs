---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22c17fccffef147e3b6ba9af6d2a55fb978d8c266200b10b045bd72a274ec4da
title: Create Custom Fields on the Messaging Session Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/support_context_passing_framework_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.support_context_passing_framework_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3d2111215e77f85e8a0d8ee85593f5d8cf7b397aa5307e0ab3fff2f183f9347
description: To use the context variables passed by the Context Passing framework in your Agentforce Service agent, create custom fields on the Messaging Session object. These fields will store the data coming from your Experience Cloud site.
products:
  - Experiences
release: "264"
---
# Create Custom Fields on the Messaging Session Object

To use the context variables passed by the Context Passing framework in your Agentforce Service agent, create custom fields on the Messaging Session object. These fields will store the data coming from your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce Service Agent add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a></td></tr></tbody></table>

Use these steps for each of the required context variables such as lastViewedArticleId or lastSearchQuery to create a corresponding custom field on the Messaging Session object.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. On the Object Manager page, use the internal Quick Find box to search for Messaging Session, and then click **Messaging Session** to open its detail page.
3. From the left menu, click **Fields & Relationships**.
4. Click **New**.
5. Select the **Text** field type, and then click **Next**.
6. Set the field label and field name to exactly match the context variable name. For example, if the variable is lastSearchQuery, the API Name must be lastSearchQuery.
7. Complete the remaining steps of the field creation wizard, setting appropriate Field-Level Security (FLS) and adding the field to necessary page layouts.
8. To complete the wizard steps, set the correct Field-Level Security and add the field to the necessary page layouts for agents to view the data.
9. Repeat steps 4 through 7 for every required context variable to make sure all data can be captured.