---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14c61a10d8f3aa9db205a7a7a34aa126b31200855bf8c6be007e284097fb201a
title: Log In to Your Org with Certificate-Based Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_certificate_based_auth_user_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_user_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff254c61724f246b554c3a52830bf4fc0bbf5883b62ebfc7ef7a5d23461660ee
description: If your Salesforce org supports certificate-based authentication as a login method, you can log in with your unique user authentication certificate instead of a username and password.
products:
  - Security
release: "264"
---
# Log In to Your Org with Certificate-Based Authentication

If your Salesforce org supports certificate-based authentication as a login method, you can log in with your unique user authentication certificate instead of a username and password.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience in <strong>All</strong> editions</td></tr></tbody></table>

If you don’t see this feature, contact your Salesforce admin to check whether your org is set up for certificate-based authentication.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important If your certificate has been compromised or if you’ve lost your personal identification verification (PIV) card, contact your Salesforce admin immediately.

1. From your browser, navigate to your org’s My Domain login page.
2. Click **Certificate-Based Login**.
    
    ![Certificate-Based Login button on login page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/security_cert_based_auth_my_domain_login.png)
3. Follow the on-screen instructions to select the certificate to log in with.
    
    If you are authenticating with a PIV card, you might be prompted to enter a PIN and then select the authenticating certificate. If you are authenticating with a certificate-authority (CA) signed certificate, you are prompted to select a [valid certificate](https://help.salesforce.com/s/articleView?language=en_US&id=000385468&type=1).
    
    After you select your unique user authentication certificate, you are authenticated to your org.
    
    If you select **Remember this decision**, the next time you log in from this browser, you’re not prompted to select a certificate.
    
    ![Remember this decision check box](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/security_cert_based_auth_remember_cert.png)
    
    If you receive an error when logging in with certificate-based authentication, contact your Salesforce admin. Your certificate might be invalid, and your admin must upload a new user authentication certificate for you. If your certificate is valid and you still receive a login error, ask your Salesforce admin to check the [Monitor Login History](https://help.salesforce.com/s/articleView?id=xcloud.users_login_history.htm&release=264.0.0&type=5 "As an admin, you can monitor all attempts to log in to Salesforce and to your Experience Cloud sites. The Login History page shows up to 20,000 records of user logins for the past 6 months. To see more records, download the information to a CSV or GZIP file.") to determine the reason for your login failure.

#### See Also

- [Add Certificate-Based Authentication to Your My Domain Login Page](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_login.htm&release=264.0.0&type=5 "After you enable certificate-based authentication in Identity Verification, add the Certificate-Based Login button to your My Domain login page. Users can click the button to authenticate using their unique user authentication certificate.")
- [Certificate-Based Authentication](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth.htm&release=264.0.0&type=5 "In addition to authentication methods like single sign-on, Salesforce provides certificate-based authentication, which you can configure to authenticate your Salesforce users with unique PEM-encoded X.509 certificates.")