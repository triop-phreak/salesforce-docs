---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e95c424842a73d98aceaece8c6fcf6a06d476d960bb3289fad489a6924a5ed00
title: Add Mobile Message Targeting Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mobile_campaign_message_targeting_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_message_targeting_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0f2792c50bf3fd2e2b0af4b50088ea469e8bf94fee63f2b04190876c1b43f6d
description: After you create a Mobile In-App Message or Mobile Data campaign, you can add message rules and promote content in Message Rules. Message rules control when a mobile in-app message shows for a visitor. For example, show the message when a visitor takes a specific action. Or only show the message a certain number of times per visit, during a specific time period, or all of the time. Use Promoted Content to promote a specific item or multiple items either by selecting the item or by using Einstein Recipes algorithms or Einstein Decisions AI.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Add Mobile Message Targeting Rules

After you create a Mobile In-App Message or Mobile Data campaign, you can add message rules and promote content in **Message Rules**. Message rules control when a mobile in-app message shows for a visitor. For example, show the message when a visitor takes a specific action. Or only show the message a certain number of times per visit, during a specific time period, or all of the time. Use Promoted Content to promote a specific item or multiple items either by selecting the item or by using Einstein Recipes algorithms or Einstein Decisions AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63021e57">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63021e57 ">To create or edit mobile campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63021e57 ">A role with Campaign Create/Edit permissions</td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63021e57 ">To publish or delete mobile campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63021e57 ">A role with Campaign Publish/Delete permissions</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note Message rules control when a mobile app user sees a message either based on frequency or after performing an action. For example, you can configure the message to appear only if the user adds an item to the shopping cart. For more information, see [Use Mobile Campaign Rules](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_rules.htm&release=264.0.0&type=5 "A critical part of a good personalization strategy is giving mobile app users information related to what they’re doing or feeling in the moment. Use campaign, experience, and message rules to deliver your message to the right person at the best time for them.").

1. Create a Mobile In-App Message or Mobile Data campaign. For more information, see [Create a Mobile In-App Message Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_in_app_message.htm&release=264.0.0&type=5 "You can use a Mobile In-App Message campaign to build and deploy messages within mobile apps. Mobile In-App Message campaigns are similar to the infobar messages you can add to your website. You build, manage, and deploy Mobile In-App Message campaigns from within Personalization so you get the same real-time data and personalization you rely on with your other campaigns. You don't need an engineer's help or App Store approval to deploy new or changed messages.") and [Create a Mobile Data Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_data.htm&release=264.0.0&type=5 "Create Mobile Data campaigns so your iOS and Android apps can process Personalization campaign data. Personalization triggers campaigns and delivers the data to your app.").
2. Click **Message Rules**.
3. To show the message for a specific action or an item action using a **Target Pages** rule:
    1. Select the rule.
    2. Complete the configuration options.
    3. To add more **Target Pages** rules, click **+New Rule**, select the rule, and complete the configuration options.
4. Each mobile in-app message includes a default **Display Frequency** rule that shows the message only one time for all time. To change the default **Display Frequency** rule:
    1. Select **Current Visit** or **Interval** from the dropdown.
    2. Complete the configuration options.
    3. To add more **Display Frequency** rules, click **+New Rule**, select the rule, and complete the configuration options.
5. To save your changes, click **OK**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_example.png)

Example

Target Pages: To show the message when the mobile app user adds an item to the cart, select **Add To Cart** from the dropdown.

![Message settings for campaign targeting rules](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_mobile_campaign_message_targeting_rules.png)

Display Frequency:

- To show the message only one time for all time, select **All-time** from the dropdown and enter 1 in the field for **Display no more than \_\_ times ever**.
- To show the message only one time for the visit, select **Current Visit** from the dropdown and enter 1 in the field for **Display no more than \_\_ times per visit**.
- To show the message only one time every three days, select **Interval** from the dropdown and enter 3 in the field for **Display no more than one time every \_\_ days**.