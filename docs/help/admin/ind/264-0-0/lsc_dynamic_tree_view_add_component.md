---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f5fe264798f07f62bf91d72e7c9d5665b6712c8c2ce3f3e013616a19c53ac19
title: Add a Dynamic Tree View Component to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_dynamic_tree_view_add_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_dynamic_tree_view_add_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ccf9faca27ad5fc1d7edcf65b6dd121d10b7cd1b161adba1ed1fa804f5fa22e
description: Use Lightning App Builder to add your Dynamic Tree View component to the parent object’s Lightning record page in Life Sciences Cloud for Customer Engagement.
products:
  - Life Sciences
release: "264"
---
# Add a Dynamic Tree View Component to a Record Page

Use Lightning App Builder to add your Dynamic Tree View component to the parent object’s Lightning record page in Life Sciences Cloud for Customer Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237289e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237289e66 ">To create and save Lightning pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237289e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237289e66 ">To access the Dynamic Tree View component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237289e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, search for and select **Lightning App Builder**.
2. Edit a record page for the parent object, or create one.
3. Search the list of components for Dynamic Tree View, and then drag the component to the page.
4. In the properties pane, enter the API name of the Dynamic Tree View Component Configuration that you created in the Admin Console.
5. To add visibility rules based on the record field, device type, or other filters, click **Add Filter**.
    
    An eye icon indicates that visibility rules are applied.
6. Save your changes to the record page, and then activate the page to share it with your users.

#### See Also

- [Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&language=en_US)