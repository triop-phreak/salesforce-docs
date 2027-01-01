---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07cfa25335debf5419ced16a452ef4a24b35275143f474713b7e182050f7f5aa
title: Install the Salesforce Connected Apps (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_mam_connected.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_connected.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91971f23d9441f61387947512cb3b82b2f8d240ac68d95994493d3d439ff4e65
description: This step is required if your org is new and there are no connected apps installed yet. Alternatively, you can log into your org using the Salesforce mobile app to trigger an installation of the required connected apps.
products:
  - Security
  - Mobile App
  - Cross Cloud
release: "264"
---
# Install the Salesforce Connected Apps (Optional)

This step is required if your org is new and there are no connected apps installed yet. Alternatively, you can log into your org using the Salesforce mobile app to trigger an installation of the required connected apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Enhanced Mobile Security available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Enhanced Mobile Security available in: Production Orgs and Sandbox</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2456e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2456e55 ">To install and uninstall connected apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2456e55 ">
              <p>Customize Application AND either</p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2456e55 ">To install and uninstall packaged connected apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2456e55 ">
              <p>Customize Application AND either</p>
              <p>Modify All Data OR Manage Connected Apps</p>
              <p style="margin-bottom:0;">AND
                Download AppExchange Packages</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2456e55 ">To read, create, update, or delete connected apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2456e55 ">
              <p>Customize Application AND either</p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2456e55 ">To create and modify Enhanced Mobile App Security settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2456e55 ">
              <p>Manage Enhanced Mobile App Security</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify Metadata</p>
            </td>
          </tr>
        </tbody>
      </table>

1. Go to the Salesforce and Chatter Connected Apps Administration page ([https://appexchange.salesforce.com/listingDetail?listingId=a0N3000000B4cUuEAJ](https://appexchange.salesforce.com/listingDetail?listingId=a0N3000000B4cUuEAJ) ).
2. Click **Get It Now**.
3. Log in with your org admin credentials.
4. Click **Install in Production**.
5. Review and agree to the Terms and Conditions and click **Confirm & Install**.
6. Select **Install for Admins Only** and click **Install**.
7. After the installation is complete, click **Done**.