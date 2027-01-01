---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c962928e55dedbf4b5dd0af422d06d6aec24e458a20fff192688d33c2ded1737
title: Enable Private Online External Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_setup_private_external_review_four.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_private_external_review_four.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a33a5963b2b66a729f4f7cfdd60532e3c3164abcdda9029afaf16c66c37efe3e
description: If customers use the guided setup for Microsoft 365 and Azure Integration, the admin has to enable the external private review in the Set Up the Auth Provider section. Contract authors can then start private online external reviews.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Enable Private Online External Review

If customers use the guided setup for Microsoft 365 and Azure Integration, the admin has to enable the external private review in the Set Up the Auth Provider section. Contract authors can then start private online external reviews.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24020e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24020e71 ">To enable external private review in the guided setup configuration</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24020e71 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

Make sure you have completed the [Microsoft 365 and Azure Integration guided setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US).

1. In Setup, find and select **Microsoft 365 and Azure Integration**.
2. Access the Auth Provider Setup by expanding Set Up the Auth Provider.
3. Click **New Auth Provider**.
4. Complete the steps mentioned in [Configure an Auth Provider](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_an_auth_provider.htm&type=5&language=en_US).
5. Select **Enable Private Mode Review**.