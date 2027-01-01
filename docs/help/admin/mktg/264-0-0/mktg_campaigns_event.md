---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2efff735c355d7bfe68335e061ce6e682cd7aede57fbf3c70cba30a3ff39bc6c
title: Automate Tasks with a Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_campaigns_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b25488731705bcb4ccb1e5ed8ed28d8c69bbeb60645ffd5d874fa0043f5fad2f
description: To take some manual work off your plate, automate common marketing tasks with a flow. Flow can listen for customer actions or events and then automate message sends, update or create records, and so on. For example, send an SMS message when someone signs up for an event.
products:
  - Marketing
release: "264"
---
# Automate Tasks with a Campaign

To take some manual work off your plate, automate common marketing tasks with a flow. Flow can listen for customer actions or events and then automate message sends, update or create records, and so on. For example, send an SMS message when someone signs up for an event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition, and in <strong class="uicontrol">Starter</strong>&nbsp;and&nbsp;<strong class="uicontrol">Pro Suite</strong>&nbsp;Editions. Your edition determines the options that you have.</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28732e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28732e78 ">To create and manage a campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28732e78 ">
              <p>Marketing Cloud Manager permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Flows and Create and
                Edit Flows user permissions AND Permissions to all elements in the
                flow</p>
            </td>

          </tr>
        </tbody>
      </table>

The event options available depend on the features enabled in your org. To review the full list of supported events, see [Event Library](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_event_library.htm&type=5&language=en_US).

1. On the Campaigns tab, create a campaign.
2. Name your campaign, enter the campaign details that you need, and click **Save**.
3. From the Start section on the Build Your Own tab, select **Event**.
4. Optionally, edit the name of the flow, and then click **Save**.
5. Click **Configure Event**.
6. In Flow Builder, click **Select Event**.
7. From the Event Library, select an event to trigger your flow.
    
    For example, to send a welcome email when someone signs up for your email list, select **Email Subscription**.
8. Complete the required fields for your event, and then save your flow.
9. From the campaign record or Flow Builder, add elements to your flow, such as a Send Email Message element or flow action.
10. When you’re done, activate the flow.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example

At Ursa Major Solar, marketer Lance wants to create a flow that welcomes new subscribers and promotes their solar products. First, Lance creates a campaign named "Product Updates - Welcome Series" and selects the Event option on the campaign record. In Flow Builder, they configure the flow to start when someone opts in to their Product Updates subscription.

Lance builds the flow to send a welcome email immediately, introducing Ursa Major Solar, and thanking the subscriber for opting in. Three days later, subscribers who opened the welcome email receive a product spotlight email that highlights the company's residential solar panel line. Subscribers who didn't open the welcome email instead receive a re-send with a different subject line. The second email gives them another chance to engage before they move further into the series. Subscribers who click through to a product page at any point exit the welcome series and enter Ursa Major Solar's sales consultation flow, where they can be assigned to a sales team member. Subscribers who don't engage in the first three emails exit the flow.