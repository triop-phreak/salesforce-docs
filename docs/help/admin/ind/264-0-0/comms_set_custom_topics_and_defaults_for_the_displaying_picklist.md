---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25c1fd84f5a19b435a1cd9bb0c157fa1f618094c3ee3392698f651c2c59e6f55
title: Configuration of Custom Topics and Defaults for the Displaying Picklist (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_custom_topics_and_defaults_for_the_displaying_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_custom_topics_and_defaults_for_the_displaying_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7ce2d8186aa4032a9d4cfcad55a509a0768ced8b514f36f514b789af77a3702
description: Customize the Displaying picklist in Enterprise Sales Management by defining custom topics and default selections for the Summary tab and Location and Subscriber tables by using integration procedures in Classic and Guided journeys.
products:
  - Communications
release: "264"
---
# Configuration of Custom Topics and Defaults for the Displaying Picklist (Managed Package)

Customize the Displaying picklist in Enterprise Sales Management by defining custom topics and default selections for the Summary tab and Location and Subscriber tables by using integration procedures in Classic and Guided journeys.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- **[Set a New Topic in the Displaying Picklist for the Summary Tab (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_set_custom_topics_and_defaults_for_the_displaying_picklist.htm&release=264.0.0&type=5)**  
    To add custom lists or topics and set a default view for the Summary tab in Enterprise Sales Management, configure the Displaying picklist and specify the new Displaying picklist option as the default within the relevant integration procedure.
- **[Set a Default Topic in the Displaying Picklist for Summary Tab (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_set_custom_topics_and_defaults_for_the_displaying_picklist.htm&release=264.0.0&type=5)**  
    Configure Enterprise Sales Management to set a preferred default view or topic that appears in the Displaying picklist for the Summary tab. This involves specifying your chosen option label as the default within the relevant integration procedure's `elementValueMap` node.

## Set a New Topic in the Displaying Picklist for the Summary Tab (Managed Package)

To add custom lists or topics and set a default view for the Summary tab in Enterprise Sales Management, configure the Displaying picklist and specify the new Displaying picklist option as the default within the relevant integration procedure.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41958e150">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41958e150 ">To add topics:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41958e150 ">Communications Cloud Admin</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41958e150 ">To configure and set a default custom view for the Summary tab:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41958e150 ">Communications Cloud Admin</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Integration Procedures, and then select **Integration Procedures**.
2. Open the active version of the relevant ESM Integration Procedure:
    - If you are configuring Enterprise quote views, in the search box, enter CustomViewSetup, and then select **ESM\_CustomViewSetup** to open it.
    - If you are configuring Enterprise order views, in the search box, enter CustomViewSetupForOrder, and then select **ESM\_CustomViewSetupForOrder** to open it.
3. Go to the CustomViewFieldsMapper step. Within its `elementValueMap` node, add your new custom view option and the field details that it shows. Use this structure:
    
    ```json
    
          "elementValueMap": {
          // ... existing options
          "Your New Option Label": { // Descriptive label for your new view
          "your_field_api_name__c": { // API name of the primary field for this view
          "isEditable": true, // Or false as needed
          "isSearchable": false, // Or true as needed
          "isVisible": true,
          "label": "Your Field Label", // Label for the column header
          "type": "Text" // Or appropriate field type (Number, Date, etc.)
          }
          // Add more field definitions if this view shows multiple columns
          }
          // more existing options
          }
         
    ```
4. Save and activate the integration procedure.

## Set a Default Topic in the Displaying Picklist for Summary Tab (Managed Package)

Configure Enterprise Sales Management to set a preferred default view or topic that appears in the Displaying picklist for the Summary tab. This involves specifying your chosen option label as the default within the relevant integration procedure's `elementValueMap` node.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41958e324">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41958e324 ">To add topics:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41958e324 ">Communications Cloud Admin</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Integration Procedures, and then select **Integration Procedures**.
2. Open the active version of the integration procedure that's relevant to your context.
    
    - For Enterprise quote views, open ESM\_CustomViewSetup.
    - For Enterprise order views, open ESM\_CustomViewSetupForOrder.
3. Go to the CustomViewsFieldMapperDefaultTopic step within the selected integration procedure.
4. Within the selected integration procedure, locate the `elementValueMap` node. In this node, update the `MemberDefaultTopic` field to define the default view. Set the `Product` key to the label of your preferred default option.
    
    For example, here's how to set the default view to an option labeled My Preferred Product View.
    
    ```json
    
          "elementValueMap": {
          "MemberDefaultTopic": {
          "Product": "My Preferred Product View" // Sets default product view
          }
          }
    ```
5. Save and activate the integration procedure.