---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aadfeea852be5cc1b116897411fa63adc3365f7cb464e7ede3676f14bb2c59da
title: Add the Action to the Account Page for the Request Insurance Proof Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_req_ins_proof_action_to_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_req_ins_proof_action_to_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 185a5895fe1f3f87186ef6c4b1fbdcf963ab3f9a0294e69e166b1ff2eead7acd
description: To give your users quick access to the Request Insurance Proof Omniscript, add the Request Insurance Proof action launcher component to the account page layout.
products:
  - Financial Services
release: "264"
---
# Add the Action to the Account Page for the Request Insurance Proof Service Process

To give your users quick access to the Request Insurance Proof Omniscript, add the Request Insurance Proof action launcher component to the account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d298633e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d298633e46 ">To set up the Request Insurance Proof service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d298633e46 ">Customize
              Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages**, and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add the **Action Launcher** to the record page.
6. In the properties pane, select the action launcher deployment name that you entered when you created the Request Insurance Proof action.
7. Save your changes.