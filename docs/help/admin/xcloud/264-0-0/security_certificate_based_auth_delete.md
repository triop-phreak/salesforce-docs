---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f6270cf573866397154e18f8c0ad9d0376ceef31c448243bfdd5f4168766c0f
title: Delete User Authentication Certificates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_certificate_based_auth_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 017772e3110c87856e5156f801a7a17589b09fec93c8633ead80ad790a1f9421
description: Delete a user authentication certificate if it’s compromised and the certificate has been revoked, expired, or no longer being used.
products:
  - Security
release: "264"
---
# Delete User Authentication Certificates

Delete a user authentication certificate if it’s compromised and the certificate has been revoked, expired, or no longer being used.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience in <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80270e35">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80270e35 ">To delete a user certificate for authentication:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80270e35 ">Manage Internal Users</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important Delete revoked certificates from your org to keep users from authenticating with them.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **User Authentication Certificates**.
2. Next to the certificate, click **Delete**.
3. Confirm the deletion.

#### See Also

- [Rename User Authentication Certificates](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_rename.htm&release=264.0.0&type=5 "You can rename a user authentication certificate. To edit more than a user certificate’s name, delete the certificate, and upload a new PEM-encoded X.509 digital certificate.")