---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0992dd4832c90b4ecb18cc172286f60adee5be33e72dddc6f1426ad26ab40380
title: Create a Carousel Push Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_create_a_carousel_push_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_create_a_carousel_push_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5ca2d42520040074038999efddef4ec7397d8fd301c38e787d32ebe2ee4a427
description: A carousel message is a push notification that contains several cards that the user can scroll through. You can specify a unique image, text, and open behavior for each card.
products:
  - Marketing
release: "264"
---
# Create a Carousel Push Notification

A carousel message is a push notification that contains several cards that the user can scroll through. You can specify a unique image, text, and open behavior for each card.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39632e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39632e47 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39632e47 ">Marketing Cloud Manager permission set AND any CMS workspace contributor role </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39632e47 ">To publish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39632e47 ">Marketing Cloud Manager permission set AND a CMS workspace contributor role of content
              admin or content manager</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Next, on the **Content** tab, select your marketing content workspace.
2. Click **Add**, and then select **Content**.
3. From the list of content types, select **Push Notification Message**.
4. Click **Create**.
5. In the editing pane on the right side of the screen, for **Push Type**, select **Carousel**.
6. Give the content an internal title and, optionally, a description. These values aren’t visible to your customers.
7. On the **Content** tab, specify the title, subtitle, and message text that you want to appear on the message.
8. In the **Card Details** section, next to **Card 1**, click **Edit**.
9. Configure the first carousel card.
    1. To add an image, expand the **Media** section, and then select an image.
    2. To add text, expand the **Text** section, and then enter the text.
    3. To specify what happens when a customer taps a carousel page, expand the **Open Behavior** tab, and then select an open behavior.
10. Next to **Card 1**, click the back arrow.
11. To add a card, click **Add Card**.
12. Configure the new card.
13. Continue adding and configuring cards until the carousel is complete.
    
    You can change the order of the cards by using the up and down arrows.
14. To add a custom icon to Android messages, expand the **Icons** section, and then configure the icons.
    1. For **Small Icon**, enter the file path for a small icon to show in the message. The small icon is typically similar to the icon for your app.
    2. For **Large Icon**, enter the file path for a large icon to show in the message. The large icon is typically related to the content of the message that you’re sending.
15. Save your work.

To make a push notification available to send in a campaign, publish it. You can’t activate a Flow that contains a push notification until the message is published.