---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c110cadc9b37282ea65ace8e0aaadb204aba016ce21dc2fc0bb996063ce615b
title: Send Flow Members to a Journey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_flow_send_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_flow_send_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 293f809e92eeb884aab7d9a24bbccf4b499f9495ae38539e17f307996160ff49
description: With Marketing Cloud Engagement+, you can send customers from your flows into existing Engagement journeys.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send Flow Members to a Journey

With Marketing Cloud Engagement+, you can send customers from your flows into existing Engagement journeys.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note

To send customers from a flow into a journey, the journey must be active, and it must use the API Event entry source.

These steps assume that you’re familiar with how to create and configure a flow. For more information, see _Salesforce Help_: [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US) and [Create and Manage a Campaign Flow](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_working.htm&language=en_US).

The ability to send flow members into your journeys unlocks options that aren’t possible with Marketing Cloud Engagement alone. For example, a flow can send a user into one of several journeys based on that user’s attributes or prior behaviors. You can also use flows to chain journeys together. When a customer completes one journey, the flow can automatically add them to a follow-up journey.

These videos show how to create segment-triggered and activation-triggered flows that send users into journeys.

1. In a flow, click the plus sign (**+**) at the point in the flow where you want to add the action.
2. Select **Send to Journey**.
3. In the Send to Journey Action pane, select a journey.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note
    
    For a journey to appear in the list, all of these considerations must be true:
    
    - The Marketing Cloud Engagement business unit for the journey must be mapped to the data space you’re currently working in.
    - The journey must be active.
    - The entry source for the journey must be an API Event.
4. Configure the Send to Journey action:
    1. For **Label**, enter a label for the action. The label is the text that appears in Flow Builder to help identify the action.
    2. For **API Name**, enter a unique name for the action. You can use this name to interact with the action using REST API.
    3. In the Set Input Values section, select the attributes to pass from the flow to the journey.

#### See Also

- [Marketing Cloud Flow Element: Send to Journey](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_to_journey.htm&language=en_US)