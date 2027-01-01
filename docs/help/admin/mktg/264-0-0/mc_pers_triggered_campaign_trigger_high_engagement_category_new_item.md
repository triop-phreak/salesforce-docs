---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03a45384aa4b2c6cba5706a9e3f484c856c66eaf714b556f2886eb1f39ddc80c
title: New Item in High-Engagement Category Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_triggered_campaign_trigger_high_engagement_category_new_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_high_engagement_category_new_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87877f0868371a0d648fcb2d972ea9a528b44b305c12adf6cab0631ef40a2d44
description: Reach users when you add a catalog item in a category that they’ve expressed high interest in. This trigger checks for new items in the user’s high-engagement categories every 6 hours and activates if the user hasn’t viewed any of the items for the specified minimum view time. A high-engagement category is based on behavior criteria that you set, such as view time and a minimum number of items purchased.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# New Item in High-Engagement Category Trigger

Reach users when you add a catalog item in a category that they’ve expressed high interest in. This trigger checks for new items in the user’s high-engagement categories every 6 hours and activates if the user hasn’t viewed any of the items for the specified minimum view time. A high-engagement category is based on behavior criteria that you set, such as view time and a minimum number of items purchased.

You can select this trigger type when you create a triggered campaign. For more information, see [Create a Triggered Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_create.htm&release=264.0.0&type=5 "Use a triggered campaign to launch a journey when a specific action or event occurs. For example, send a promotion to a shopper who spent time viewing a product but didn’t purchase. You can recommend unread articles or products to a visitor who has spent more than 5 minutes reading about a topic. You can remind new users to complete onboarding steps, or alert sales reps when target prospects spend a certain amount of time on your site. When creating a triggered campaign, you can define when to trigger the campaign, which users to target, and which experiences to deliver.").

## Configuration Options

You can set these options when you add this trigger to a campaign.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:83.33333333333334%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18837e57">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18837e60">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e57 ">Item Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e60 ">Specify the type of catalog item. This trigger uses the primary catalog
              items in Marketing Cloud Personalization: Product, Article, and Blog. It
              doesn’t use custom catalog objects. </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e57 ">User Activity Lookback</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e60 ">
              <p style="margin-bottom:0;">The number of days to consider when determining whether a user is highly
                engaged with a category. Base the number of days on the typical visit
                frequency of your more engaged customers.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e57 ">Category Minimum View Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e60 ">
              <p style="margin-bottom:0;">The number of minutes that a highly engaged user must spend viewing items
                in the category during the user activity lookback period. Fewer minutes
                make more categories eligible as high-engagement categories, and the
                trigger activates for more categories.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e57 ">Category Minimum Purchases</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e60 ">The number of purchases the user must make during the activity lookback
              time period to be considered highly engaged with the category. To limit the
              number of high-engagement categories, the Category Minimum View Time setting
              is applied.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e57 ">Enable Created Date Fallback</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e60 ">If the item doesn’t have a Published Date attribute, select this option
              to use the date that the product first appeared in your Personalization
              catalog. You can populate this value through the site map or through an ETL
              data feed. </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e57 ">Catalog Filters</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e60 ">Add filters for product average rating, price, features, or a custom
              field.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e57 ">Behavior Filters</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e60 ">Add filters for user behavior such as whether the user did or didn’t
              favorite, add to cart, purchase, receive recommendations, or view certain
              products.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e57 ">Triggered Item Frequency Limits</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e60 ">Override the trigger item frequency limit. </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e57 ">Campaign Frequency Limits</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18837e60 ">Control how many times a triggered campaign activates for a
              profile.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create a Triggered Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_create.htm&release=264.0.0&type=5 "Use a triggered campaign to launch a journey when a specific action or event occurs. For example, send a promotion to a shopper who spent time viewing a product but didn’t purchase. You can recommend unread articles or products to a visitor who has spent more than 5 minutes reading about a topic. You can remind new users to complete onboarding steps, or alert sales reps when target prospects spend a certain amount of time on your site. When creating a triggered campaign, you can define when to trigger the campaign, which users to target, and which experiences to deliver.")
- [Filters for Triggered Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_filter.htm&release=264.0.0&type=5 "You can apply user behavior or catalog filters for some triggered campaigns to refine qualification for trigger activation. A user behavior filter is based on customer interaction with the trigger items. A catalog filter is based on catalog attributes. For example, you can add a catalog filter to a product back in stock trigger to have it activate only if the item price is less than $100. Or, you can add a behavior filter so the trigger only activates if the user favorites the product.")
- [Trigger Frequency](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_frequency.htm&release=264.0.0&type=5 "Frequency limits apply to the number of triggers that Marketing Cloud Personalization sends for a user profile for a specified time period.")