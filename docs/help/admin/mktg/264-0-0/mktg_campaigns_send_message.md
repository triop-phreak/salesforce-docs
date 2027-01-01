---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed437a75e69d3fd57d5f615d4f10cf4d5e05880d71b2a77b8a60454bc4a893a7
title: Send a Message with a Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_campaigns_send_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_send_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6443ee17c7e92fe8b96cd8af7784736c61a3f4ac7fc9b8233ee98dc0bb1ceb5b
description: To send marketing messages, start your campaign with a flow triggered by a list or segment. Then, build out your flow with message elements and add content from your CMS workspace. After you activate the flow, messages send to members of your list or segment.
products:
  - Marketing
release: "264"
---
# Send a Message with a Campaign

To send marketing messages, start your campaign with a flow triggered by a list or segment. Then, build out your flow with message elements and add content from your CMS workspace. After you activate the flow, messages send to members of your list or segment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition, and in <strong class="uicontrol">Starter</strong>&nbsp;and&nbsp;<strong class="uicontrol">Pro Suite</strong>&nbsp;Editions. Your edition determines the options that you have.</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9381e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9381e78 ">To create and manage a campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9381e78 ">
              <p>Marketing Cloud Manager permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Flows and Create and
                Edit Flows user permissions AND Permissions to all elements in the
                flow</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Campaigns tab, create a campaign.
2. Name your campaign, enter the campaign information that you need, and click **Save**.
3. From the Start section on the Build Your Own tab, select **List** or **Segment**.
4. Optionally, edit the name of the flow, and then click **Save**.
5. Set a schedule for your flow. To begin sending immediately, finish configuring your campaign, and then select **Send Now** in the Schedule section.
    
    Messages send only when you activate the campaign.
6. In the Start section, select a segment or actionable list.
7. If you’re working with a segment, publish it. Even if your segment is already published, publishing it again helps ensure that the segment is up to date.
    1. Allow time for the segment to publish, and then refresh the page.
    2. To preview who’s in the segment, click **Preview**.
8. Add message elements, and select or create content as needed.
9. For each message in your flow, complete these steps.
    1. Edit and customize the content.
    2. Preview and test the content.
    3. Publish the message.
    4. Configure required message details, such as sender and communication subscription.
    5. To reorder a message element or to view it in the flow, click the dropdown list for the message, and then select **View in Flow**.
10. If needed, add and configure a time-based wait element in your flow.
    
    To add or remove other elements, open Flow Builder.
11. When you’re done, activate the flow. If you’re working with a segment trigger, decide when to republish it, and then finish activating.
    
    Flow Builder uses the segment’s publish schedule. For the most up-to-date data, select the option to republish the segment immediately before running the flow.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example At Ursa Major Solar, marketer Lance wants to send a product update to a specific group of customers. To set up this campaign, Lance creates a campaign called "Spring Product Update." In the Start section, Lance selects List as the flow trigger and saves the flow. Next, Lance selects the list of customers that they created for this campaign and sets a schedule for the flow. Finally, Lance adds a Send Email element and creates an email that highlights the latest product improvements. When everything looks right, Lance activates the flow, and the email sends at the scheduled date and time.