---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e10ea146057a287e61c66a187c1cb81a3288b7e98168a57dec35fd6c6d99f16
title: Set Up a Record Type to Identify Service Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_and_set_up_a_record_type_to_identify_service_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_and_set_up_a_record_type_to_identify_service_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f983e181263373f12fbf77e278c901ed28fa6014060e5667ea1577c45eb4bd9b
description: When an order is activated, if account records don’t already exist, then they are created from the order product recipients and linked to the assets. The record type of these records is based on the Customer Site Record Type that you configure in the Revenue Cloud for Communications Settings.
products:
  - Communications
release: "264"
---
# Set Up a Record Type to Identify Service Accounts

When an order is activated, if account records don’t already exist, then they are created from the order product recipients and linked to the assets. The record type of these records is based on the Customer Site Record Type that you configure in the Revenue Cloud for Communications Settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13067e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13067e54 ">To create or change record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13067e54 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13067e54 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13067e54 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13067e54 ">To activate object state definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13067e54 ">Assetize Order</td>

          </tr>
        </tbody>
      </table>

See [Automate Asset Creation from Orders by Using Flows](https://help.salesforce.com/s/articleView?id=ind.qocal_automate_creation_and_update_of_assets.htm&language=en_US&type=5).

1. Create a record type in the Account object.
    
    See [Create Record Types.](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&language=en_US&type=5)
2. Ensure that when you create a service account, it is linked to this record type:
    1. In Setup, find and select **Revenue Cloud for Communications Settings**.
    2. Configure the customer site record type based on your business use case.
        
        The recommended Customer Site Record Type is Service.

- **[Incorporate Multirecipient Functionality in the Assetize Order Flow](https://help.salesforce.com/s/articleView?id=ind.comms_incorporate_multirecipient_functionality_in_the_assetize_order_flow.htm&release=264.0.0&type=5)**  
    Salesforce provides the pre-built Assetize Order flow to streamline the conversion of orders into assets. To create service accounts from OrderItemRecipient in Revenue Cloud for Communications, add Create Service Accounts for Order (createOrderServiceAccount)​ ​invocable action as a step.