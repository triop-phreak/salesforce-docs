---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f90df91f2b8f79521e9183daf8a17aaf0d903c25cbb60b07cfb192e9c36b1b35
title: Configure the Create Order Action for Multisite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_configure_create_order_action_multisite.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_configure_create_order_action_multisite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6444923f05847d0ee0f3bfea4aed60ba44e2e38052e759cf914f3e876233b23
description: Override the predefined Create Order action on the Quote object to ensure the correct flow is triggered.
products:
  - Energy and Utilities
release: "264"
---
# Configure the Create Order Action for Multisite

Override the predefined Create Order action on the Quote object to ensure the correct flow is triggered.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19249e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19249e70 ">To create user profiles and users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19249e70 ">Energy &amp; Utilities Cloud Features</td>

          </tr>
        </tbody>
      </table>

1. From the Quote record page, click the **Setup** gear icon, and then select **Edit Object**.
2. Select **Page Layouts**, and then select **Quote Layout**.
3. In the **Salesforce Mobile and Lightning Experience Actions** section, click to override the predefined actions.
4. Make sure the **Create Order** action is present and configured correctly.
5. Select **Save**.