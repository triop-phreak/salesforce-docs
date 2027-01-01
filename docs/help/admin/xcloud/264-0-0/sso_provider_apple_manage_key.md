---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05a4bf4377d1622188d11db8ca875e14ad862d40bd211452021cb842d3e61748
title: Manage Apple Auth. Provider and Private Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_provider_apple_manage_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_apple_manage_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88e2000bbf1535b9a1e71ca8860b4c1fecb1a1a34cc25861f640ba255eda5a91
description: After you create your Apple Auth. Provider, you can edit it to change settings or upload a new Apple key. Upload a new Apple key, for example, if you suspect that the key is compromised. After uploading the new Apple key, revoke the old one.
products:
  - Security
release: "264"
---
# Manage Apple Auth. Provider and Private Key

After you create your Apple Auth. Provider, you can edit it to change settings or upload a new Apple key. Upload a new Apple key, for example, if you suspect that the key is compromised. After uploading the new Apple key, revoke the old one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46449e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46449e70 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46449e70 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46449e70 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46449e70 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

To upload a new Apple key, download a new key from Apple to your computer. The key is contained in a text file ending in .p8.

1. From Apple, create a Apple key according to [Create a private key to access a capability](https://help.apple.com/developer-account/#/devcdfbb56a3) in Apple Help.
2. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Auth. Providers**.
3. Next to your Apple auth. provider, click **Edit**.
4. Click **Upload Key**, and select the .p8 file that you downloaded from Apple.
5. After uploading a new key, revoke the old one according to [Revoke, edit, and download keys](https://help.apple.com/developer-account/#/dev3a82eef1c?sub=deve86584d6a) in Apple Help.