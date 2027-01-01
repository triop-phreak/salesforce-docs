---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d3cc713f2a7b2701b9a5732eeeba45f18066d265b3f774843d35d1dab3faf3b
title: Configure the Product Transfer Action for Inventory Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventorysearch_transferaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_transferaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8bf4c7b4f1e588952cce121791d0bcb54e301b15cb30250afb145ab7242b009
description: Define the types of actions that users can perform on search results. Create action configurations to help users launch Flow, Lightning Web Component, or Omniscript-based actions. For your inventory search experience, help users transfer products by creating an action configuration with the prebuilt Product Transfer lightning web component. The Product Transfer lightning web component is a workflow that helps users transfer serialized and non-serialized products across inventory locations.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure the Product Transfer Action for Inventory Search

Define the types of actions that users can perform on search results. Create action configurations to help users launch Flow, Lightning Web Component, or Omniscript-based actions. For your inventory search experience, help users transfer products by creating an action configuration with the prebuilt Product Transfer lightning web component. The Product Transfer lightning web component is a workflow that helps users transfer serialized and non-serialized products across inventory locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2904e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2904e70 ">To configure the searchable object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2904e70 ">
              <p>Use Criteria-Based Search and Filter system permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Inventory Search system permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Criteria-Based Search and Filter, and then select **Criteria-Based Search and Filter**.
2. On the Action Configuration tab, click **New**.
3. Enter a name for the action.
    
    The name appears on the button that users click to launch the action in the search results page. The API name is automatically populated. The Action Scope field is set to Global by default.
4. For Action Type, select **LightningWebComponent**.
5. For Action Reference, select **Product Transfer**.
6. Enter a description.
7. Save your changes.

You select your action configuration in the search criteria configuration that you create for Inventory Search.

#### See Also

- [Create a Search Action](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_actions_create.htm&type=5&language=en_US)