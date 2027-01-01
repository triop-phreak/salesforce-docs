---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c13b7694c0abddb6210642173eccd1eaa87d6ca23c9161600def4e45a12979d8
title: Create a Private External Review Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_setup_private_external_review_three.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_private_external_review_three.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 801ffdfdab27e973abd6ec93a02e6d6f997124a3ff35d991ffb7d30549c0577f
description: Use the Digital Experience site name to create a private external review setting in the contract type config.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Private External Review Setting

Use the Digital Experience site name to create a private external review setting in the contract type config.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52461e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52461e71 ">To create private external review setting</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52461e71 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Contract Type Config**.
2. Click **New**.
3. Enter the values for the compare contract versions contract type config.
    1. In Contract Type, select **Default**.
    2. In Usage Type, select **Document Setting**.
    3. In Config Type, select **External Private Review Guest Site Name**.
    4. In Config Value, enter the URL of the site that you previously created.
        
        See [Create a Digital Experience Site for Private Online External Review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_private_external_review_two.htm&type=5&language=en_US).
4. Click **Create**.

After you've created a private external review setting, then you've to [Enable Private Online External Review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_private_external_review_four.htm&release=264.0.0&type=5 "If customers use the guided setup for Microsoft 365 and Azure Integration, the admin has to enable the external private review in the Set Up the Auth Provider section. Contract authors can then start private online external reviews.")