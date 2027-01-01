---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18fd1bfb8abab04cb692bbd7f48486f1dc9f346f3301bbd94621ca430a0d50a6
title: Configure Privacy Policy Batch Sizes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/privacy_policy_configure_batch_size.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.privacy_policy_configure_batch_size.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8db31326792716a9b19bedacba399bff42fd526f73415a3dec93b862dde88b15
description: Adjust the number of records processed per batch to optimize performance and avoid governor limit errors.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure Privacy Policy Batch Sizes

Adjust the number of records processed per batch to optimize performance and avoid governor limit errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2305e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2305e68 ">To create, edit, and schedule privacy policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2305e68 ">Manage Privacy Center Policies</td>

          </tr>
        </tbody>
      </table>

If your privacy jobs fail due to system limits or timeout errors, reduce the batch size to process fewer records at once. You can set this value from 1 through 2,000.

1. In Privacy Center, go to the **Privacy Policies** tab.
2. Open the page containing batch size settings.
    - For a new policy, go to the Add Object page.
    - For an existing policy, select **Edit** from the policy's dropdown list to open the Edit Policy Details page.
3. Select **Set batch size manually**.
4. In the Batch Size field, enter a number from 1 through 2,000.
5. Save your changes.