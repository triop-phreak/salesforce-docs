---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ecd9ee4406b85283c1198b4969aaaaeffce29126361cd448a96332675653c06
title: Review Pre-Arbitration and Arbitration Details for Mastercard Transaction Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_review_pre_arbitration_and_arbitration_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_review_pre_arbitration_and_arbitration_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6a87994e71e9ca9740514d92a7d061d2dfd5833b00348336d14eb71085252d9
description: Give your dispute case owners a guided process to review the details collected for initiating pre-arbitration. With the guided process, dispute case owners can either accept pre-arbitration and close the dispute or escalate the case to arbitration.
products:
  - Financial Services
release: "264"
---
# Review Pre-Arbitration and Arbitration Details for Mastercard Transaction Disputes

Give your dispute case owners a guided process to review the details collected for initiating pre-arbitration. With the guided process, dispute case owners can either accept pre-arbitration and close the dispute or escalate the case to arbitration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d143768e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143768e69 ">To configure Omniscripts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143768e69 ">
              <p>Omnistudio admin</p>
              <p>AND</p>
              <p>Financial Services Cloud Standard</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Enable the Omnistudio Metadata setting. See [Enable Omnistudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US).
- Disable the Omnistudio Managed Package Runtime setting. See [Disable Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Omnistudio**.
2. In the Omnistudio app, from the navigation bar, select **Omniscripts**.
3. In the Omniscripts list view, find and select **FSCTransactionDisputeManagement/ReviewPreArbitrationDetails**.
4. Open version 1 of the Omniscript.
5. To create a clone of the Omniscript, click **New Version**.
6. Activate the Omniscript.