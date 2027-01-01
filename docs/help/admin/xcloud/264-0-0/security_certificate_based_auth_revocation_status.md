---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0df4e5fa88483f773b4961ad61bc0c714fec9f6467cecb7227ce32bc7774541f
title: Validate the Revocation Status of User Authentication Certificates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_certificate_based_auth_revocation_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_revocation_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc5ac83a1d020d7d33e3548858ffc05f944c18136c61a377a1ba7a26380ac25c
description: Each time users log in with a certificate, you can validate its revocation status using the Online Certificate Status Protocol (OCSP) or Certificate Revocation Lists (CRL). With OCSP, Salesforce checks the revocation status of certificates in real time. If an OCSP status check fails, or a certificate isn’t configured for OCSP, Salesforce uses a CRL instead.
products:
  - Security
release: "264"
---
# Validate the Revocation Status of User Authentication Certificates

Each time users log in with a certificate, you can validate its revocation status using the Online Certificate Status Protocol (OCSP) or Certificate Revocation Lists (CRL). With OCSP, Salesforce checks the revocation status of certificates in real time. If an OCSP status check fails, or a certificate isn’t configured for OCSP, Salesforce uses a CRL instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience in <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77124e35">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77124e35 ">To manage certificate-based-authentication:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77124e35 ">Manage Internal Users</td>
          </tr>
        </tbody>
      </table>

Before you enable revocation status checks, make sure that your uploaded user certificates contain OCSP or CRL endpoints. This setting prevents logins with certificates that don’t have valid endpoints or have a revoked status.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Identity Verification**.
2. Select **Check the revocation status of certificates**.
3. Save your changes.

#### See Also

- [Review Certificate Login Errors](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_errors.htm&release=264.0.0&type=5 "When you enable certificate revocation status checks, Salesforce prevents logins with certificates that are revoked or can’t be validated. To see why a certificate login failed, check your org’s Login History page. Review these login errors.")
- [Enable Certificate-Based Authentication](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_enable.htm&release=264.0.0&type=5 "To use certificates to authenticate individual users to your org, you must enable certificate-based authentication.")
- [Upload a User Authentication Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_upload.htm&release=264.0.0&type=5 "After enabling certificate-based authentication, you can upload PEM-encoded X.509 digital certificates to authenticate individual users to your org.")