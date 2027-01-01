---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a58711898cce841d47516da0908f14c64ce37d025e11ba1b7c08309e1bab0beb
title: Create a Triggered Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_triggered_campaign_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41135dc49d74485015aa36bc47ac6b7630d95b31284025630414a38abe9811e9
description: Use a triggered campaign to launch a journey when a specific action or event occurs. For example, send a promotion to a shopper who spent time viewing a product but didn’t purchase. You can recommend unread articles or products to a visitor who has spent more than 5 minutes reading about a topic. You can remind new users to complete onboarding steps, or alert sales reps when target prospects spend a certain amount of time on your site. When creating a triggered campaign, you can define when to trigger the campaign, which users to target, and which experiences to deliver.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a Triggered Campaign

Use a triggered campaign to launch a journey when a specific action or event occurs. For example, send a promotion to a shopper who spent time viewing a product but didn’t purchase. You can recommend unread articles or products to a visitor who has spent more than 5 minutes reading about a topic. You can remind new users to complete onboarding steps, or alert sales reps when target prospects spend a certain amount of time on your site. When creating a triggered campaign, you can define when to trigger the campaign, which users to target, and which experiences to deliver.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10776e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10776e38 ">To create a triggered campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10776e38 ">A role with Campaigns Create/Edit permissions</td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10776e38 ">To publish a triggered campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10776e38 ">A role with Campaigns Publish/Delete permissions</td>

          </tr>
        </tbody>
      </table>

Before you create a triggered campaign, complete the required setup steps, and configure a triggered campaign template. A triggered campaign requires a triggered template. See [Requirements for Creating Triggered Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_prerequisites.htm&release=264.0.0&type=5 "To create a triggered campaign, you must configure components in Contact Builder, Journey Builder, and Personalization.").

1. From the main navigation, select **Triggered** | **Triggered Campaigns**.
2. Click **New Campaign** and name your campaign.
3. Select the trigger type and related options. For more information, see [User Triggers](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_types_user.htm&release=264.0.0&type=5 "A user trigger activates a campaign based on user behavior.") and [Catalog Triggers](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_types_catalog.htm&release=264.0.0&type=5 "A catalog trigger activates a campaign based on updates or changes to item data in your catalog. The trigger activates after a change in your catalog, but what drives the trigger is the amount of time the user views an item before the catalog change occurs.").
4. (Optional) For some trigger types, you can add a catalog filter to narrow campaign qualification based on criteria, such as product price, average rating, features, or style.
5. (Optional) For some trigger types, you can add a behavior filter to narrow campaign qualification based on user behaviors, such as adding a product to favorites or to the cart.
6. To override the default dataset setting for how many times an item appears during a campaign, select **Trigger Item Frequency**.
7. To control how many times a triggered campaign activates for a profile, for Campaign Frequency Limits, add a **New Frequency Limit** time frame, and a maximum number of triggers.
8. To schedule when the campaign triggers for qualified users, click **Add Delay** and configure these settings as needed.
    
     
    | Setting | Description |
    | --- | --- |
    | Delay Send | Delays sending the campaign after the trigger activates based on the amount of time entered. |
    | Send during specific days and hours | Sends the trigger during the specified time. You can select multiple days and times. If multiple trigger events occur outside the send window, each event can still trigger a campaign for a qualified user. |
    | Use your browser’s current timezone offset | The days and hours that you choose are based on your own time zone. |
    | Use the recipient’s timezone | The days and hours that you choose are based on the time zone of each campaign recipient’s device. |
9. To add a campaign targeting rule, click **Add Rule** and select the category and rule. You can use AND logic to add multiple rules. For more information, see [Rule Categories](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_rule.htm&release=264.0.0&type=5 "There are a variety of rules that you can add for campaign targeting and rule-based campaign experiences when you create or edit a campaign.").
10. Select either **A/B Test** or **Rule Based Test** as the campaign type.
11. If you select **A/B Test**, enter a percentage for the experience and control groups. For more information, see [A/B Test Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_a_b_test.htm&release=264.0.0&type=5 "When creating an A/B test campaign, you include multiple experiences, and assign each experience a percentage of traffic. A/B tests give you flexibility and control over how Personalization distributes traffic and which users see which experiences.").
    
    Users must qualify for an experience to be included in the control group. Users in the control group aren’t sent to the journey.
12. If you select **Rule Based Test**, enter a percentage for the control group, click **Add Rule**, and select the category and rule for the experience. For more information, see [Rule Categories](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_rule.htm&release=264.0.0&type=5 "There are a variety of rules that you can add for campaign targeting and rule-based campaign experiences when you create or edit a campaign.").
    
    You can also add experiences by clicking the clone icon or **Experience+** in the left navigation.
    
    You can add multiple rules, but visitors must satisfy all the rules, regardless of the order, to qualify for the experience.
13. For each experience, select the triggered campaign template to use.
14. For each experience, click **Add to Journey Builder** and configure the API event and Marketing Cloud Engagement contact key to ensure that users who qualify are added to the journey.
15. Save your campaign, and publish it when you’re ready to go live.

In Contact Builder, update the Marketing Cloud Engagement data extension to include fields for any options you added in the triggered template for each campaign experience.

#### See Also

- [User Triggers](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_types_user.htm&release=264.0.0&type=5 "A user trigger activates a campaign based on user behavior.")
- [Catalog Triggers](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_types_catalog.htm&release=264.0.0&type=5 "A catalog trigger activates a campaign based on updates or changes to item data in your catalog. The trigger activates after a change in your catalog, but what drives the trigger is the amount of time the user views an item before the catalog change occurs.")
- [Filters for Triggered Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_filter.htm&release=264.0.0&type=5 "You can apply user behavior or catalog filters for some triggered campaigns to refine qualification for trigger activation. A user behavior filter is based on customer interaction with the trigger items. A catalog filter is based on catalog attributes. For example, you can add a catalog filter to a product back in stock trigger to have it activate only if the item price is less than $100. Or, you can add a behavior filter so the trigger only activates if the user favorites the product.")
- [Trigger Frequency](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_frequency.htm&release=264.0.0&type=5 "Frequency limits apply to the number of triggers that Marketing Cloud Personalization sends for a user profile for a specified time period.")
- [Triggered Campaigns Use Cases](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_use_case_triggered.htm&release=264.0.0&type=5 "Drive impact through Triggered Campaigns, passing real-time information to Marketing Cloud Engagement. Check out these example personalization use cases that other customers have used in triggered campaigns.")