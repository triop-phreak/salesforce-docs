---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46d029830557d9b350b01fc8ec1ea634cbe524995bbb36447dc2ec5e41a7dc59
title: Show Images on Service Resource Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_show_images_and_ratings_on_service_resource_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_show_images_and_ratings_on_service_resource_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b89a49bc1d6f7b722c782c0003094dc17b5c5bac96c32d9bb994ed7db4bbcb6a
description: Use formula fields to show various types of information, such as ratings and status, as images on service resource cards.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Show Images on Service Resource Cards

Use formula fields to show various types of information, such as ratings and status, as images on service resource cards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29406e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29406e69 ">
              <ul>
                <li>To add fields:</li>

                <li>To customize compact layouts:</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29406e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29406e69 ">To view compact layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29406e69 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note

For more information about the factors that affect a service resource image, see the [Guest users cannot access the SmallPhotoURL field once Communities are enabled in an org](https://help.salesforce.com/s/articleView?id=000337455&type=1&language=en_US) knowledge article.

1. On the Service Resource object, create a formula field that shows an image. For more information, see [Sample Image Link Formulas](https://help.salesforce.com/s/articleView?id=platform.useful_advanced_formulas_image_links.htm&type=5&language=en_US) and [Formula Operators and Functions Overview](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&type=5&language=en_US).
2. To show the formula field on service resource cards, edit the compact layout. For more information, see [Change the Fields That Appear on Service Resource Cards](https://help.salesforce.com/s/articleView?id=platform.ls_change_the_fields_that_appear_on_the_service_resource_cards.htm&release=264.0.0&type=5 "Modify the compact layout to change the fields that appear on the service resource cards when users create a service appointment.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_example.png)

Example

To show ratings for service resources:

1. Create a custom field.
    - Field Label and Field Name: RatingNumber
    - Type: Number
    - Length: 1
2. Create a formula field.
    - Field Label and Field Name: Rating
    - Formula Return Type: Text
    - Rating (Text):
        
        ```
        IMAGE( 
        CASE( RatingNumber__c , 
        1, "/img/samples/stars_100.gif",
        2, "/img/samples/stars_200.gif",
        3, "/img/samples/stars_300.gif", 
        4, "/img/samples/stars_400.gif", 
        5, "/img/samples/stars_500.gif", 
        "/img/samples/stars_000.gif"), 
        "rating")
        ```
3. To show the Rating field on service resource cards, edit the compact layout to ensure that Salesforce Scheduler shows the Rating field, and then save your changes.
4. In the respective Rating fields for resources, enter appropriate values.

To view service resource cards with images, run flows. You can also use external systems to capture ratings and populate the Rating field.