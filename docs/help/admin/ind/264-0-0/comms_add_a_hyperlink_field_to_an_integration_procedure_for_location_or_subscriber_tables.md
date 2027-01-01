---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7ba0d0db86699a21c5350ad59692c1857f7e9fc69b45c52c3dab36320f91756
title: Add a Link Field to Integration Procedure for Location or Subscriber Tables (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_a_hyperlink_field_to_an_integration_procedure_for_location_or_subscriber_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_a_hyperlink_field_to_an_integration_procedure_for_location_or_subscriber_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3dd65edf2f1f2db344b06f859d39d86e81032a88ee0f5eb3534d5a08e927dec
description: Configure the relevant integration procedure to include your custom URL field, enabling the field to appear as a clickable link in the Location or Subscriber tables within Enterprise Sales Management.
products:
  - Communications
release: "264"
---
# Add a Link Field to Integration Procedure for Location or Subscriber Tables (Managed Package)

Configure the relevant integration procedure to include your custom URL field, enabling the field to appear as a clickable link in the Location or Subscriber tables within Enterprise Sales Management.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46967e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46967e81 ">To add topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46967e81 ">Communications Cloud Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you created the custom URL field. See [Create a Custom URL Field for Quote Member (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_custom_url_field_for_quote_member.htm&release=264.0.0&type=5 "To store and display clickable links in Location or Subscriber tables within Enterprise Sales Management, create a custom field of the URL data type on the Quote Member object.").

To make your custom URL field visible and functional as a link in the tables, add it to the appropriate integration procedure's configuration.

1. From Setup, in the Quick Find box, enter Integration Procedures, and then select **Integration Procedures**.
2. Open the active version of the integration procedure controlling the table view.
    
    - ESM\_CustomViewSetup (for quote tables)
    - ESM\_CustomViewSetupForOrder (for order tables)
3. Go to the specific step within the integration procedure where table columns are defined.
    
    - For Classic journey (Quote Member tables): Go to the CustomQMFieldMapper step.
    - For Guided journey (Quote Member tables): Go to the GuidedCustomQMFieldMapper step.
4. Add a JSON object within this step's configuration for the custom URL field that you created. Set the `type` key to `hyperlink`.
    
    Example:
    
    ```json
    
          {
          "label": "Custom Link", // You can use the column name provided in the "Create the Custom URL Field" section, Step 5 any custom name you prefer, which will appear as the link text for all records.
          "name": "Your_Custom_URL_Field_API_Name__c", // Use your field API name from the "Create the Custom URL Field" section, Step 5
          "topic": ["All"], // Optional: Assign to relevant topics
          "type": "hyperlink", // Must be 'hyperlink'
          "visible": true, // Set visibility as needed
          "editable": true // Set editability as needed
          }
    ```
    
    (Note: Replace placeholders with the actual field label and field API name of the custom URL field that you created).
5. Save and activate the integration procedure.