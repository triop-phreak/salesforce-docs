---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0103c13bf718565a466a9b72c8a513a325be749e22967ad7b8dba37ada1efb6
title: Send Prospects to a Marketing Cloud Next Flow From Engagement Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_flow_engagement_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_flow_engagement_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0628da72f7ec0dcd73ba48c1acc80f800b9d57ce963a2771e429187ad9944f5
description: Automatically send a prospect to a Marketing Cloud Next flow when they land on a step in an Engagement Studio program. You can use this functionality to connect your automations, and to route prospects to channels available in Marketing Cloud Next, such as WhatsApp and SMS.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Send Prospects to a Marketing Cloud Next Flow From Engagement Studio

Automatically send a prospect to a Marketing Cloud Next flow when they land on a step in an Engagement Studio program. You can use this functionality to connect your automations, and to route prospects to channels available in Marketing Cloud Next, such as WhatsApp and SMS.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce Enterprise and Unlimited Editions with Account Engagement Growth, Plus, Advanced, and Premium Editions, along with Data 360 or Marketing Cloud Next editions.</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d111585e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111585e67 ">To use On-Demand flows in Engagement Studio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111585e67 "><span>Marketing Cloud Account Engagement</span> Administrator or Marketing role</td>

          </tr>
        </tbody>
      </table>

## Considerations

Before you begin, review these considerations.

- Some Marketing Cloud Next channels, such as SMS and WhatsApp, are available as paid add-ons.
- To use an On-Demand flow to send an SMS message, format prospect phone numbers according to [ITU E.164 standards](https://www.itu.int/rec/T-REC-E.164/en) and use a standard country code.
- After a prospect is sent to the designated flow, they immediately move to the next step in the Engagement Studio program. Engagement Studio doesn’t wait for the flow to complete.

## Configure Your Flow and Engagement Studio Program

1. In Marketing Cloud Next, create an On-Demand flow and add action elements as needed. For example, send an SMS or WhatsApp message.
2. In Salesforce Setup, assign the RunFlow user permission to the B2BMA integration user profile.
3. Share the flow you created with the B2BMA integration user.
    1. From the flow record, click **Sharing**.
    2. Find and select the B2B integration user.
    3. Save your work.
4. In Account Engagement, configure the Engagement Studio program to send prospects to your flow.
    1. Select **Automations** and then **Engagement Studio**.
    2. Open the program that you want to work with and select the **Build** tab.
    3. On the program canvas, click the **+** icon.
    4. Under **Send to Flows**, select the flow.
    5. Save your work.