---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbad9fa0e3a55209a7aea116b6ccc9063b01e545ca01f4a94dafea837c5ee8ad
title: Enable Certificate-Based Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_certificate_based_auth_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff30e4b0cf05adf6da06dccea9b1a5ba08b279696e2746f5a286415c37e3101f
description: To use certificates to authenticate individual users to your org, you must enable certificate-based authentication.
products:
  - Security
release: "264"
---
# Enable Certificate-Based Authentication

To use certificates to authenticate individual users to your org, you must enable certificate-based authentication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience in <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99937e35">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99937e35 ">To enable certificate-based-authentication:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99937e35 ">Manage Internal Users</td>
          </tr>
        </tbody>
      </table>

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Identity Verification**.
2. Select **Let users authenticate with a certificate**.

#### See Also

- [Define Identity Verification Settings for Your Orgs and Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_setup_identity_verification.htm&release=264.0.0&type=5 "Define how and when users verify their identity for an entire org or Experience Cloud site.")
- [Add Certificate-Based Authentication to Your My Domain Login Page](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_login.htm&release=264.0.0&type=5 "After you enable certificate-based authentication in Identity Verification, add the Certificate-Based Login button to your My Domain login page. Users can click the button to authenticate using their unique user authentication certificate.")