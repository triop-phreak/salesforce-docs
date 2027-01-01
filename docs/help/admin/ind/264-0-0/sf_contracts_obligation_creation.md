---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee7ea3d2de19cfaa6e6b9b753e3c3ecb60af8237d16953e05b6ff47fc753ebf2
title: Obligation Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_obligation_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_obligation_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dce79a5fcdf641a2ea10a80458201966ed8cdcddf53957566adabbe90edb573
description: The obligation manager can create an obligation from the Obligations object and then associate it with a contract, or create an obligation directly from the contract's record page. You can create obligations for a contract with any status; however, the obligation state remains as On Hold until the contract is in the status defined in the Activate Obligations Based on Contract Status config value.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Obligation Creation

The obligation manager can create an obligation from the Obligations object and then associate it with a contract, or create an obligation directly from the contract's record page. You can create obligations for a contract with any status; however, the obligation state remains as On Hold until the contract is in the status defined in the Activate Obligations Based on Contract Status config value.

Points to remember:

- The start date and end date of the obligation must be after the start date of the contract.
- The end date of the obligation can be after the contract end date.
- The names of the obligations associated with a contract must be unique.
- The default obligation state of a new obligation is On Hold.

## Create an Obligation from the Obligations Object

The obligation manager can create an obligation from the Obligations object and then associate it with a contract. You can create obligations for a contract with any status; however, the obligation state remains as On Hold until the contract is in the status defined in the Activate Obligations Based on Contract Status config value.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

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
                  <p style="margin-bottom:0;">To create an obligation:</p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">Obligation Manager permission set</p>
                </td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Obligations**.
2. Click **New**.
3. Enter these mandatory details:
    
    - **Name**: The name of the obligation.
    - **Reference Object**: The object associated with the obligation. For example, Contract.
    - **Assignee**: The assignee user associated with the obligation.
    - **Party**: The party who executes or delivers the obligation.
    - **Status**: The status of the obligation.
    - **Start Date**: The start date of the obligation.
4. Save your changes.

**See Also**

[Activate Obligations Based on Contract Status](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_activate_obligations_based_on_contract_status.htm&release=264.0.0&type=5 "Configure the Activate Obligations Based on Contract Status setting to control when obligations transition from On Hold to Active, Inactive, or Expired. The default value is Activated.")

## Create an Obligation from the Contract Record Page

The obligation manager can create an obligation directly from the contract's record page. You can create obligations for a contract with any status; however, the obligation state remains as On Hold until the contract is in the status defined in the Activate Obligations Based on Contract Status config value.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:6.2015503875969%">
              <col style="width:93.7984496124031%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">USER PERMISSIONS NEEDED</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">To create an obligation:</p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">Obligation Manager permission set</p>
                </td>

              </tr>
            </tbody>
          </table>

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

1. On the Contract record detail page, click the **Obligations** tab.
    
    The page is blank when there are no obligations associated with the contract.
    
    ![No obligations are associated with the current contract document](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_obligation_empty_state_1.png)
2. Click **New Obligation**.
3. Enter these mandatory details:
    
    - **Name**: The name of the obligation.
    - **Reference Object**: The object associated with the obligation. For example, Contract.
    - **Assignee**: The assignee user associated with the obligation.
    - **Party**: The party who executes or delivers the obligation.
    - **Status**: The status of the obligation.
    - **Start Date**: The start date of the obligation.
4. Save your changes.

**See Also**

[Activate Obligations Based on Contract Status](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_activate_obligations_based_on_contract_status.htm&release=264.0.0&type=5 "Configure the Activate Obligations Based on Contract Status setting to control when obligations transition from On Hold to Active, Inactive, or Expired. The default value is Activated.")