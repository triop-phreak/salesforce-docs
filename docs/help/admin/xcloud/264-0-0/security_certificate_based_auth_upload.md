---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c69e794f62ac4ad8aad3d626063f0156505d1d8bd369f774cc01dd9ab6ab5b52
title: Upload a User Authentication Certificate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_certificate_based_auth_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8222c679c3943edfe57c985620a908f93370bc3c9b10bfc487545f344b451b61
description: After enabling certificate-based authentication, you can upload PEM-encoded X.509 digital certificates to authenticate individual users to your org.
products:
  - Security
release: "264"
---
# Upload a User Authentication Certificate

After enabling certificate-based authentication, you can upload PEM-encoded X.509 digital certificates to authenticate individual users to your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience in <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23699e51">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23699e51 ">To upload user certificates for authentication:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23699e51 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

Before enabling certificate-based authentication, keep these requirements in mind.

- This feature is available only in orgs configured with the Let users authenticate with a certificate setting enabled on the Identity Verification page in Setup.
- Certificated-based authentication isn’t supported in Experience Cloud sites.
- If you use a user authentication certificate from a Public CA vendor, the certificate must chain to a valid Root CA for your instance. For a list of valid Public CA vendors, add /cacerts.jsp to your instance URL, such as https://MyCompany.my.salesforce.com/cacerts.jsp.
- User authentication certificates must contain the Client Authentication EKU (Extended Key Usage) extension.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)
    
    Important With Google Chrome Root Program Policy v1.7, your user authentication (client) and server certificates can't originate from the same Public Root CA in the Chrome Trusted Root List. With this change, you can no longer use certificates that include EKUs for both user and server authentication. To prevent disruptions, transition to separate certificate hierarchies. The Google Chrome policy changes take effect on June 15, 2026, but you can experience issues with certificate renewal for some Public CA vendors before that date.
    
    For more information, see [Upcoming Mandatory Changes to Public Key Infrastructure (PKI)](https://help.salesforce.com/s/articleView?id=005237282&type=1&language=en_US).
- Uploaded user authentication certificates must be PEM-encoded X.509 digital certificates.
- An uploaded PEM file can contain a single certificate or up to 10 certificates in a certificate chain.
- An uploaded PEM file can be up to 1 MB.
- The user authentication certificate can’t be expired.
- The user authentication certificate must be unique to a single Salesforce org.
- A user can have multiple authentication certificates, but a certificate must be unique to a user.
- The user must be able to connect to port 8443. Certificate-based authentication operates off Salesforce port 8443.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **User Authentication Certificates**.
2. Click **Upload New Certificate**.
    
    ![Upload user certificates for authentication](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/security_cert_based_auth_upload.png)
3. For Label, give the certificate a descriptive name to make it easy to identify. The Unique Name field for the certificate auto-populates.
4. Click **Choose File**, and go to the PEM-encoded X.509 digital certificate to upload for the user.
5. Select the user to authenticate with the certificate.
6. Click **Save**.

#### See Also

- [Enable Certificate-Based Authentication](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_enable.htm&release=264.0.0&type=5 "To use certificates to authenticate individual users to your org, you must enable certificate-based authentication.")
- [Add Certificate-Based Authentication to Your My Domain Login Page](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_login.htm&release=264.0.0&type=5 "After you enable certificate-based authentication in Identity Verification, add the Certificate-Based Login button to your My Domain login page. Users can click the button to authenticate using their unique user authentication certificate.")