---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a0cfd70c1be79dc1a5ac7b9cde0ba22b27b624e16f29ff93815f58a404baa67
title: Certificate-Based Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_certificate_based_auth.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 037e3a0e24097f05422176a37438b4dae200f7f6e98b891619ea15e25f3ab4ba
description: In addition to authentication methods like single sign-on, Salesforce provides certificate-based authentication, which you can configure to authenticate your Salesforce users with unique PEM-encoded X.509 certificates.
products:
  - Security
release: "264"
---
# Certificate-Based Authentication

In addition to authentication methods like single sign-on, Salesforce provides certificate-based authentication, which you can configure to authenticate your Salesforce users with unique PEM-encoded X.509 certificates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience in <strong>All</strong> editions</td></tr></tbody></table>

Certificate-based authentication complies with [FedRAMP High Authenticator Assurance Level (AAL) 3 digital identity requirements](https://www.fedramp.gov/assets/resources/documents/CSP_Digital_Identity_Requirements.pdf) and [personal identification verification cards](https://piv.idmanagement.gov/pivcertchains/). Your org can also use certificate authority-signed (CA) certificates with certificate-based authentication. View the list of [Outbound Messaging SSL CA Certificates](https://login.salesforce.com/cacerts.jsp).

Certificate-based authentication uses the Mutual Transport Layer Security (mTLS) protocol. With this protocol, Salesforce and the user mutually prove their identity to each other by using a process called the mTLS handshake. Here's a high-level overview of the authentication flow.

- The user goes to your My Domain login page and clicks **Certificate-Based Login**.
- Salesforce sends its server certificate and certificate chain to the user's browser.
- The browser verifies the server certificate and chain.
- If prompted, the user selects or provides a user authentication certificate, also known as a client certificate. This step can vary depending on the browser, the Salesforce service that the user is accessing, and whether the user has used the certificate before.
- The user's browser sends the user authentication certificate and the certificate chain to the Salesforce server. Salesforce verifies the certificate and chain by using the user authentication certificate configured in your org settings.
- After Salesforce and the browser have mutually authenticated each other, the user is logged in.

To add the user authentication certificate to your org, upload it to your User Authentication Certificates in Setup. Alternatively, use REST API, SOAP API, and standard API object creation to manage the [UserAuthCertificate object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userauthcertificate.htm). You can then integrate the uploaded user certificates with an external API tool, such as Data Loader. External API tools can help you manage your user certificates.

Before enabling certificate-based authentication, keep these requirements in mind.

- This feature is available only in orgs configured with the Let users authenticate with a certificate setting enabled on the Identity Verification page in Setup.
- Certificated-based authentication isn’t supported in Experience Cloud sites.
- If you use a user authentication certificate from a public CA vendor, the certificate must chain to a valid Root CA for your instance. For a list of valid Public CA vendors, add /cacerts.jsp to your instance URL, such as https://MyCompany.my.salesforce.com/cacerts.jsp.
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

## Configuration Tasks

To set up certificate-based authentication for an API client, see [Set Up a Mutual Authentication Certificate for API Login](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_uploading_mutual_auth_cert.htm&release=264.0.0&type=5 "To improve security by preventing impersonation, you can require mutual authentication when a client app tries to access Salesforce data. With mutual authentication, the client app and the Salesforce server prove their identity to each other with signed certificates by using the Mutual Transport Layer Security (mTLS) protocol. As a prerequisite for mutual authentication, upload your client certificate to Salesforce.") and [Configure Your API Client to Use Mutual Authentication](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_uploading_mutual_auth_cert_api.htm&release=264.0.0&type=5 "To use mutual authentication when calling Salesforce services via API, configure your client app to present your client certificate and chain to Salesforce. For security reasons, the client certificate must be used only in your org.").

To configure certificate-based authentication for UI login, see the resources below.

- **[Enable Certificate-Based Authentication](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_enable.htm&release=264.0.0&type=5)**  
    To use certificates to authenticate individual users to your org, you must enable certificate-based authentication.
- **[Validate the Revocation Status of User Authentication Certificates](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_revocation_status.htm&release=264.0.0&type=5)**  
    Each time users log in with a certificate, you can validate its revocation status using the Online Certificate Status Protocol (OCSP) or Certificate Revocation Lists (CRL). With OCSP, Salesforce checks the revocation status of certificates in real time. If an OCSP status check fails, or a certificate isn’t configured for OCSP, Salesforce uses a CRL instead.
- **[Review Certificate Login Errors](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_errors.htm&release=264.0.0&type=5)**  
    When you enable certificate revocation status checks, Salesforce prevents logins with certificates that are revoked or can’t be validated. To see why a certificate login failed, check your org’s Login History page. Review these login errors.
- **[Upload a User Authentication Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_upload.htm&release=264.0.0&type=5)**  
    After enabling certificate-based authentication, you can upload PEM-encoded X.509 digital certificates to authenticate individual users to your org.
- **[Add Certificate-Based Authentication to Your My Domain Login Page](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_login.htm&release=264.0.0&type=5)**  
    After you enable certificate-based authentication in Identity Verification, add the Certificate-Based Login button to your My Domain login page. Users can click the button to authenticate using their unique user authentication certificate.
- **[View Details About User Authentication Certificates](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_view.htm&release=264.0.0&type=5)**  
    You can view all user authentication certificates uploaded for your org, and you can view certificates assigned to a single user. From these views, you can see when the certificates were uploaded and when they expire. You can also rename and delete certificates.
- **[Download a User Authentication Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_download.htm&release=264.0.0&type=5)**  
    You can download the PEM-encoded X.509 digital certificate previously uploaded to your org.
- **[Rename User Authentication Certificates](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_rename.htm&release=264.0.0&type=5)**  
    You can rename a user authentication certificate. To edit more than a user certificate’s name, delete the certificate, and upload a new PEM-encoded X.509 digital certificate.
- **[Delete User Authentication Certificates](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_delete.htm&release=264.0.0&type=5)**  
    Delete a user authentication certificate if it’s compromised and the certificate has been revoked, expired, or no longer being used.
- **[Log In to Your Org with Certificate-Based Authentication](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_user_login.htm&release=264.0.0&type=5)**  
    If your Salesforce org supports certificate-based authentication as a login method, you can log in with your unique user authentication certificate instead of a username and password.

#### See Also

- [Session Security](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_sessions.htm&release=264.0.0&type=5 "After logging in, a user establishes a session with the platform. Use session security to limit exposure to your network when a user leaves the computer unattended while still logged in. Session security also limits the risk of internal attacks, such as when one employee tries to use another employee’s session. Choose from several session settings to control session behavior.")
- [Object Reference for Salesforce and Lightning Platform: UserAuthenticationCertificate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userauthcertificate.htm)