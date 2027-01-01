---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0872d327b3f90ff02392ad86a105f555bbebc41eadad61c029cc52165bace924
title: Rename User Authentication Certificates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_certificate_based_auth_rename.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_rename.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e379bfb5c3ce207801855d99f2da204ab4979ca3b275de78d2d41e2dec11d01
description: You can rename a user authentication certificate. To edit more than a user certificate’s name, delete the certificate, and upload a new PEM-encoded X.509 digital certificate.
products:
  - Security
release: "264"
---
# Rename User Authentication Certificates

You can rename a user authentication certificate. To edit more than a user certificate’s name, delete the certificate, and upload a new PEM-encoded X.509 digital certificate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience in <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74949e35">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74949e35 ">To rename user certificates for authentication:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74949e35 ">Manage Internal Users</td>
          </tr>
        </tbody>
      </table>

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **User Authentication Certificates**.
2. Next to the certificate that you want to rename, click **Edit**.
3. For Label, enter a new descriptive name for the certificate. The Unique Name field for the certificate auto-populates.
4. Click **Save**.

#### See Also

- [Delete User Authentication Certificates](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_delete.htm&release=264.0.0&type=5 "Delete a user authentication certificate if it’s compromised and the certificate has been revoked, expired, or no longer being used.")