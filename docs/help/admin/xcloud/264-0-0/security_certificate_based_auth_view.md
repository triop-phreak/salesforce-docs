---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 694a57560e73ee14df379cc9590dc0a89bec8d80a9b1efab38eccdc3eefd4604
title: View Details About User Authentication Certificates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_certificate_based_auth_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f99a30ea6a6c4e3065a63659ef74a251938be5b94833234d0b66ec31d308c275
description: You can view all user authentication certificates uploaded for your org, and you can view certificates assigned to a single user. From these views, you can see when the certificates were uploaded and when they expire. You can also rename and delete certificates.
products:
  - Security
release: "264"
---
# View Details About User Authentication Certificates

You can view all user authentication certificates uploaded for your org, and you can view certificates assigned to a single user. From these views, you can see when the certificates were uploaded and when they expire. You can also rename and delete certificates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience in <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104971e35">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104971e35 ">To upload, rename, or delete user certificates for authentication:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104971e35 ">Manage Internal Users</td>
          </tr>
        </tbody>
      </table>

To view certificates uploaded for your entire org:

- From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **User Authentication Certificates**.
    
    ![View all certificates uploaded for your org](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/security_cert_based_auth_list_view.png)

To view certificates assigned to a single user:

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **User**.
2. Select the user.
3. On the User page, scroll to the User Authentication Certificates section.
    
    ![View all certificates assigned to a user](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/security_cert_based_auth_user_view.png)

To view details about a certificate:

- Navigate to a User Authentication Certificate view, and click the certificate.
    
    ![View details about a user authentication certificate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/security_cert_based_auth_details.png)

#### See Also

- [Download a User Authentication Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_download.htm&release=264.0.0&type=5 "You can download the PEM-encoded X.509 digital certificate previously uploaded to your org.")
- [Rename User Authentication Certificates](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_rename.htm&release=264.0.0&type=5 "You can rename a user authentication certificate. To edit more than a user certificate’s name, delete the certificate, and upload a new PEM-encoded X.509 digital certificate.")
- [Delete User Authentication Certificates](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_delete.htm&release=264.0.0&type=5 "Delete a user authentication certificate if it’s compromised and the certificate has been revoked, expired, or no longer being used.")