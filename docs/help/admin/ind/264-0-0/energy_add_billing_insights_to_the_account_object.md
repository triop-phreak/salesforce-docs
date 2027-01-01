---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c5334ee0b6d170ccc71cc05dbcdd6f251931fe3017751d4d8631312e528be48
title: (Optional) Add Billing Insights to the Account Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_add_billing_insights_to_the_account_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_add_billing_insights_to_the_account_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9944fa571c9c4ff5c5677a9404bc95089338dc4055a80dead146d4ded6a98ff6
description: The Billing Insights component is available on the out-of-the-box Account record page, but if you have a custom Account record lightning page, you must either deactivate the custom page or add the component to the page manually.
products:
  - Energy and Utilities
release: "264"
---
# (Optional) Add Billing Insights to the Account Object

The Billing Insights component is available on the out-of-the-box Account record page, but if you have a custom Account record lightning page, you must either deactivate the custom page or add the component to the page manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, Performance, Unlimited, and Developer Editions with Energy and Utilities Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60866e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60866e34 ">To edit the layout of the account object</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60866e34 ">Energy &amp; Utilities Cloud Features</td>
          </tr>
        </tbody>
      </table>

1. To open your custom app page, from Setup, enter Lightning App Builder in the Quick Find box, select **Lightning App Builder**, and then click **Edit** next to the page.
2. From the Components section, drag the **Billing Insights** component and drop it in the console.
3. Save your changes.

See Also:

[Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&language=en_US)