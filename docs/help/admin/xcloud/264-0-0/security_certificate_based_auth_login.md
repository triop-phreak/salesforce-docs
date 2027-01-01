---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7354d927490cf3745662311da58c279638071740b400d48ffc7017ba594f79ec
title: Add Certificate-Based Authentication to Your My Domain Login Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_certificate_based_auth_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e677e9694ddf726bd702b807d9b69f2bebfcf1a818b8f8790b9f954ee1aa72b4
description: After you enable certificate-based authentication in Identity Verification, add the Certificate-Based Login button to your My Domain login page. Users can click the button to authenticate using their unique user authentication certificate.
products:
  - Security
release: "264"
---
# Add Certificate-Based Authentication to Your My Domain Login Page

After you enable certificate-based authentication in Identity Verification, add the Certificate-Based Login button to your My Domain login page. Users can click the button to authenticate using their unique user authentication certificate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience in <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65710e35">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65710e35 ">To add certificate-based authentication to a login page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65710e35 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Make sure that you’ve completed these steps before adding certificate-based authentication to your My Domain login page.

- Enable certificate-based authentication. See [Enable Certificate-Based Authentication](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_enable.htm&release=264.0.0&type=5 "To use certificates to authenticate individual users to your org, you must enable certificate-based authentication.").
- Upload user certificates for authentication. See [Upload a User Authentication Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_upload.htm&release=264.0.0&type=5 "After enabling certificate-based authentication, you can upload PEM-encoded X.509 digital certificates to authenticate individual users to your org.")

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **My Domain**.
2. Under Authentication Configuration, click **Edit**.
3. For Authentication Service, select **Certificate**.
    
    ![Select Certificate as an Authentication Service](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/security_cert_based_auth_my_domain.png)
4. Click **Save**.
    
    The Certificate-Based Login button is now on your My Domain login page.
    
    ![Certificate-Based Login button on My Domain login page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/security_cert_based_auth_my_domain_login.png)

#### See Also

- [Log In to Your Org with Certificate-Based Authentication](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_user_login.htm&release=264.0.0&type=5 "If your Salesforce org supports certificate-based authentication as a login method, you can log in with your unique user authentication certificate instead of a username and password.")
- [Enable Certificate-Based Authentication](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_enable.htm&release=264.0.0&type=5 "To use certificates to authenticate individual users to your org, you must enable certificate-based authentication.")
- [Customize Your My Domain Login Page with Your Brand](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_login_branding.htm&type=5&language=en_US)