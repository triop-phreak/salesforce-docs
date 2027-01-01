---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7974b411de9701a456535c01f4490efbe168926fc0182a8a07b094446893333
title: Create Ad Availability View Configuration Records for Media Plan Amendments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_availability_config_add_amend.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_add_amend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10502130478a2a97605be37a2f13c7fcee040c812259b31ae5b930ed763379b3
description: After a media planner or sales rep activates an advertisement campaign order, an ad operations specialist can initiate an amendment from the order record page. Salesforce then creates an amended media plan that includes the information from the standard line item fields in the original media plan. If ad quote lines and their child records are included in the context definition, they're copied from the original media plan to the new media plan. To set the original quote and order to the Amended status, admins create an Ad Availability View Configuration record. To copy custom quote line item fields from the original media plan to the amended one, can create another such record.
products:
  - Media
release: "264"
---
# Create Ad Availability View Configuration Records for Media Plan Amendments

After a media planner or sales rep activates an advertisement campaign order, an ad operations specialist can initiate an amendment from the order record page. Salesforce then creates an amended media plan that includes the information from the standard line item fields in the original media plan. If ad quote lines and their child records are included in the context definition, they're copied from the original media plan to the new media plan. To set the original quote and order to the Amended status, admins create an Ad Availability View Configuration record. To copy custom quote line item fields from the original media plan to the amended one, can create another such record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66357e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66357e62 ">To create ad availability view configuration records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66357e62 ">Media Cloud Designer permission set</td>

          </tr>
        </tbody>
      </table>

## Set Status of Quote and Order Records to Amended

To make sure that Salesforce sets the status of the original quote and order records to Amended, add Amended as a picklist value for the Quote Status field on the quote object and the Order Status field on the order object. Then, create an ad availability view configuration record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note A new order isn't created until you run the quote-to-order process on the new quote.

1. Add and activate a picklist value named Amended in the Quote Status field in the Quote object and the Order Status field in the Order object.
    
    See [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US).
2. From the App Launcher, search and select **Ad Availability View Configuration**.
3. Click **New** and enter these values:
    - Name: Enter a name that uniquely identifies the quote and order status configuration.
    - Configuration Key: MediaPlanStatuses
    - Configuration Value: `{"Amended" : "Amended"}`
    - Active: **Selected**
4. Save your changes.

## Copy Custom Quote Line Item Field Information to the New Media Plan

To copy the custom quote line item fields to the new media plan, create an Ad Availability View Configuration record.

1. From the App Launcher, search and select **Ad Availability View Configuration**.
2. Click **New** and enter these values:
    
    - Name: Enter a name that uniquely identifies the quote and order status configuration.
    - Configuration Key: media.asm.amendFlow.qli.fields
    - Configuration Value: Enter the developer names of the quote line item fields that you want to include in media plans for amended orders separated by a comma.
    - Active: **Selected**
    
    To include information from the quote line item fields, such as Sort Order and Validation Result, enter SortOrder,ValidationResult as configuration value.
3. Save your changes.