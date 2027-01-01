---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3411ff6897a8850321e9f1564948bd5cc392eb43de20980931a6a22a86d06156
title: Add Usage Components to Usage Object Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_asset_record_page_for_usage_selling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_asset_record_page_for_usage_selling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 691097e2940507fa5ee26b8dc14fcb6ebbf291f247470cef24368db16ca46e9a
description: To track consumption, rates, and grant balances, you can use a consolidated view for an object record page. You can also clone the view for your objects in a different app, such as Rate Management.
products:
  - Revenue Cloud
release: "264"
---
# Add Usage Components to Usage Object Record Pages

To track consumption, rates, and grant balances, you can use a consolidated view for an object record page. You can also clone the view for your objects in a different app, such as Rate Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d208098e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208098e72 ">To edit page layouts in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208098e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Select a record page, and then click **Edit**.
    
    You can select an account, an asset, a contract, or a custom binding object record page.
3. To add components to tabs for the consolidated view, from the Components list, select these components and drop them to the record page layout.
    
    |  |  |
    | --- | --- |
    | Component name | Corresponding tab |
    | Usage Rates | Rates |
    | Usage Grant Details | Grants |
    | Policy Details | Policies |
    | Source Asset Details | Source Assets |
    | Commitment Relationship Details | Commitment Details |
    | Managed Assets | Manage Asset |
4. Save your changes.

#### See Also

- [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US)