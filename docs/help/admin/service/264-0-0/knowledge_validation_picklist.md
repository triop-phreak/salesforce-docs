---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f470e66568d9c54f88bbaac0064c877caf0dd8a9f6cc49fdd2738edaf5378161
title: Define Validation Status Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_validation_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_validation_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cdc92c5d9e015bfb94820f05897af8e7784fba1b7297f356146177624b5e9f5
description: When the Validation Status field is enabled on the Knowledge Settings page, you can create picklist values that show the state of the article. For example, values could be Validated, Not Validated, or Needs Review.
products:
  - Service Cloud
release: "264"
---
# Define Validation Status Picklist Values

When the Validation Status field is enabled on the Knowledge Settings page, you can create picklist values that show the state of the article. For example, values could be Validated, Not Validated, or Needs Review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162558e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162558e68 ">To create or change validation status picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162558e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note In Salesforce Classic, validation status picklist values aren’t retained when you export articles for translation. Articles with picklist values can be imported, however, and their values are retained as long as the values exist in your organization.

1. From Salesforce Classic Setup, enter Validation Statuses in the Quick Find box, then select **Validation Statuses**.
2. On the picklist edit page, click **New** to add new values to the validation status field. You can also edit, delete, reorder, and replace picklist values.
    
    When you replace a picklist value, the system replaces it in all versions of the article, including any archived versions.
3. Add one or more picklist values (one per line) in the text area.
4. To set the value as the default for the picklist, be sure to select the Default checkbox.
5. Click **Save**.

#### See Also

- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")