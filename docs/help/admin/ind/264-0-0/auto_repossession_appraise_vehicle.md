---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 993bd4192027ec88d4222fec0cf1b3335e1d38a9b0212344a6da0e9f5dd3e533
title: Appraise a Repossession Vehicle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_appraise_vehicle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_appraise_vehicle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebf14fe4a7dc8658a037040423ea5b5940c66af450624662dcbaa2076c367a18
description: Establish a repossessed vehicle's recovery value from market-source valuations, adjusted for its actual condition.
products:
  - Automotive
release: "264"
---
# Appraise a Repossession Vehicle

Establish a repossessed vehicle's recovery value from market-source valuations, adjusted for its actual condition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127242e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127242e63 ">To appraise a repossession vehicle:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127242e63 ">Industries Repossession Management</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127242e63 ">To create Appraisal records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127242e63 ">Industries Repossession Management, with Appraisal Management enabled</td>

          </tr>
        </tbody>
      </table>

Appraisal Management and Automotive Components for Appraisal Management must be enabled. See Permissions and Features for Appraisal Management. For the one-provider-value behavior, see [Vehicle Appraisal for Repossession in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_vehicle_appraisal.htm&type=5&language=en_US).

Run the guided appraisal wizard from a Repossession to capture vehicle details and condition, review market-source valuations, and record a final adjusted value.

1. From the Repossession record, open the **Collateral** tab.
2. For the collateral you want to value, click **Create Appraisal** to launch the appraisal wizard.
3. Review the populated vehicle fields.
4. Select Ownership Type and Trim Type, and enter mileage and its unit.
5. Click **Next**.
6. Select the vehicle condition, and click **Next**.
7. Review valuations from each market source, and select one **Provider Value**.
    
    The wizard uses only the provider you select; it doesn't combine valuations across providers.
8. Click **Next**.
9. Review and adjust the proposed valuation.
    
    Verify Selected Provider and Provider Value, enter an Adjusted Value (Final Value is calculated), select Adjustment Type, and enter Adjustment Reason.
10. Click **Submit**.

The wizard creates the appraisal with your final adjusted value and displays it on the Collateral tab for that repossession item.