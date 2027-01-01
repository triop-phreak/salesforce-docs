---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6adc584ec29c40f72f7fe30892e2addcc381a91fe5cc88783747e37ca80a02f6
title: Configure Addresses for an Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_address_configure_addresses_for_an_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_configure_addresses_for_an_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56256b0b160c8103311b7459f5de344f05e5e0a5f598648d8c71143a0f9942e4
description: Configure how account addresses appear in the accounts list view by using Admin Console. This configuration defines the display format for Contact Point Addresses and Sample Management Addresses, enhancing their visibility for users in critical areas such as the Ship To field on a Sample Order. Optimized address views aid sales representatives in quickly identifying important account locations for better engagement and streamlined workflows.
products:
  - Life Sciences
release: "264"
---
# Configure Addresses for an Account

Configure how account addresses appear in the accounts list view by using Admin Console. This configuration defines the display format for Contact Point Addresses and Sample Management Addresses, enhancing their visibility for users in critical areas such as the Ship To field on a Sample Order. Optimized address views aid sales representatives in quickly identifying important account locations for better engagement and streamlined workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46349e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46349e67 ">To access account address settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46349e67 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, create the required custom formula fields. See [Custom Formula Fields for Account Address](https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_create_custom_formula_fields.htm&release=264.0.0&type=5 "Configure how addresses are shown across the Life Sciences Commercial app by creating custom formula fields. Use the custom fields for both Contact Point Addresses and Sample Management Addresses. For example, Sample Management Addresses appear when you create a sample order or sample transfer. You can apply this custom field usage across the entire organization or for individual profiles.").

1. From the App Launcher, find and select **Admin Console**.
2. Select **Address**, and then select **Account Address**.
3. Under the Account Address section, for the Contact Point Address Formula Field, select the custom formula field you created for Contact Point Address.
4. Under Sample Management Address, for the Address Formula Field, select the formula field you created on the Address object.
5. Save your changes.