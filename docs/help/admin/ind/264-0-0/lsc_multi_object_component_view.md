---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3425bec99c829fabd581b84f1a8720197b9252d9adb57f47653c88775e8fdbd
title: Set Up the Multi-Object Record View Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_multi_object_component_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_multi_object_component_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c01481401ea700bf1d6650dda839dad99ee849b32272c44e1c36b1e352a75411
description: To help users in Life Sciences Cloud for Customer Engagement view fields from multiple objects on a single record page, add the Multi-Object Record View component to record pages.
products:
  - Life Sciences
release: "264"
---
# Set Up the Multi-Object Record View Component

To help users in Life Sciences Cloud for Customer Engagement view fields from multiple objects on a single record page, add the Multi-Object Record View component to record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34129e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34129e66 ">To access and work with Life Sciences Cloud for Customer Engagement multi-object
              components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34129e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34129e66 ">To create and save Lightning pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34129e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When you install the Life Sciences Cloud for Customer Engagement managed package, the default Lightning record pages for these objects include the Multi-Object Record View component:

- Account
- Inquiry
- Provider Visit
- Visit

You can add the component to other Lightning record pages for the Account and Inquiry objects and object types.

1. From Setup, in the Quick Find box, search for and select **Lightning App Builder**.
2. Edit a record page, or create one.
3. Search the list of components for Multi-Object, and then drag the Multi-Object Record View component to the page’s Details tab.
4. Remove any other detail components from the tab.
5. Save your changes to the record page, and then activate the page to share it with your users.

#### See Also

- [Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&language=en_US)