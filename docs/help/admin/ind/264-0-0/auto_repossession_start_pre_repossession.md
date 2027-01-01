---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abe0f00068a814a4e758db830f86b1d142be686b5f080fec75749122c3efe917
title: Start Pre-Repossession from a Collection Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_start_pre_repossession.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_start_pre_repossession.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: add108a4569b33c78498ed3d10041f2006ce807b09270835cc80f2194334f113
description: Turn a delinquent account into a tracked Repossession, with a record for the account and an item for each vehicle you pursue.
products:
  - Automotive
release: "264"
---
# Start Pre-Repossession from a Collection Plan

Turn a delinquent account into a tracked Repossession, with a record for the account and an item for each vehicle you pursue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139024e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139024e63 ">To start pre-repossession:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139024e63 ">Industries Repossession Management</td>

          </tr>
        </tbody>
      </table>

For a vehicle to appear in the list, the Financial Account must be linked to it through the chain Financial Account → Financial Account Party Financial Asset → Party Financial Asset → Asset → Vehicle. An admin must also create an Action Launcher Deployment for the pre-repossession action, add the Action Launcher component to the Collection Plan record page in Lightning App Builder, and select that deployment for the component.

You can also start pre-repossession from a Financial Account. Starting from the Collection Plan is the recommended path.

1. From the App Launcher, find and select **Repossession Console**.
2. Open the Collection Plan for the delinquent account.
3. From the Action Launcher, search for and select **Initiate Pre-Repossession Process**.
4. Review the list of financed assets tied to the account.
    
    Each row shows the vehicle's Name, Identification Number, Model Name, and Status.
5. To narrow the list, search by asset name or identification number.
6. Select the checkbox for each vehicle to pursue for recovery.
7. Click **Submit**.

Salesforce creates a Repossession record for the account and a Repossession Item for each selected asset. The Repossession record page opens with tabs including Collections Overview, Collateral, and Assessments.