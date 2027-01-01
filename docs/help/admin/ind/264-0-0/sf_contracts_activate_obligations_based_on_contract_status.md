---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83566d2c67dba3a71a637ee2f9ad47b0b4d9c62c21ca4ad237706ff9a335621f
title: Activate Obligations Based on Contract Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_activate_obligations_based_on_contract_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_activate_obligations_based_on_contract_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3302cbdc707a1ae757a775c0b5079cc15afc0677689e85ddc469adfa6a937c8c
description: Configure the Activate Obligations Based on Contract Status setting to control when obligations transition from On Hold to Active, Inactive, or Expired. The default value is Activated.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Activate Obligations Based on Contract Status

Configure the Activate Obligations Based on Contract Status setting to control when obligations transition from On Hold to Active, Inactive, or Expired. The default value is Activated.

For example, the Activate Obligations Based on Contract Status contract type config setting is defined as Activated. When the contract status changes to Activated, the state of the obligation changes to Active.

Also, an email notification is sent when the state of the obligation changes if you set up the Contractual Obligations notification type. See [Manage Notification Delivery Settings for Obligations](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_notification_delivery_settings_for_obligations.htm&release=264.0.0&type=5 "The CLM admin can enable or disable obligation email and in-app notifications from Notification Delivery Settings. The notification is sent for all obligation status changes.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">REQUIRED EDITIONS</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Unlimited, Professional, and Developer Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">USER PERMISSIONS NEEDED</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">To define obligation notification settings:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">CLM Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Contract Type Config.
2. Click **Contract Type Config**.
3. Click **Edit** on Activate Obligations Based On Contract Status setting.
4. Review the default values are:
    
    - Contract Type: Default
    - Usage Type: Obligation Setting
    - Config Type: Activate Obligations Based On Contract Status
    - Config Value: {Activated}
        
        If required, you can update the config value. The contract's impact on the obligation state is defined using the config value. The state of obligations associated with a contract is updated based on the change in the contract's status.
5. Click **Continue**.

**See Also**

[Relation Between Contract Status and Obligation State](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_relation_between_contract_status_and_obligation_state.htm&release=264.0.0&type=5 "The default state of an obligation is On Hold. The state of the obligations associated with a contract is updated to Active, Inactive, or Expired based on any change in the contract's status and the start and end dates of the obligation.")