---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02e6c2d33c8332b0abc8fe0b8a4f48fdbcbeb88d466ec1800bf4d242c120e41b
title: Create an App Integration for SSO in Okta
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_sso_app_for_okta.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_app_for_okta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c9dff1ad8bd20683d407c431746a7f74f15aaac3b27c316f16e0608760d7bbf
description: To use Okta as your identity provider while using single-sign on, configure the correct settings for your app integration.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create an App Integration for SSO in Okta

To use Okta as your identity provider while using single-sign on, configure the correct settings for your app integration.

Set up the OWN

## Set Up the Own OIN App

Own has a pre-built app integration available in Okta's Integration Network (OIN). After you prepare Okta for integration, you can use this app.

1. Open the Okta application.
2. Navigate to the Applications page.
3. Click Browse App Catalogue.
4. In the search bar, enter "Own" and select the Own app. The Add App page will open:
    
    Name the app and click Done.
5. Click Sign-On Options. Scroll down to the Settings to Sign on methods and the SAML 2.0 section.
6. Click More details.
7. Copy the Issuer value.
8. Download the Signing Certificate.
    
    The certificate will be downloaded as a .cert file. Change its extension to a .pem file before uploading it in the Own Data Platform.
9. Enter the values in the corresponding fields in the Own Data Platform.
10. (Optional) To enable SP-Initiated sign in, enable the SP-Initiated checkbox, copy the Sign On URL value from Okta and paste it into the IdP SSO URL field.
11. Click Next. It might take a few minutes to verify your settings.
12. Once your settings are verified, the IdP Parameters will be displayed.
13. Back in Okta, in the Settings section, click Edit in the top right.
14. Enter the IdP Parameters from the Own Data Platform in the corresponding fields in the Advanced Sign-on Settings section.
15. Click Finish.

## Set Up Own as an Okta AIW App

SAML app integrations use federated authentication standards to give end users one-click access to your SAML application. The Okta App Integration Wizard (AIW) generates the XML needed for the SAML request. You can set up the app using the Okta App Integration Wizard (AIW).

1. Open the Okta application.
2. Navigate to the Applications page.
3. Click Create App Integration.
4. Select SAML 2.0 and click Next.
5. Enter an App name and click Next.
6. In the Single sign-on URL field, enter any URL (it will be replaced with the correct parameter later on).
7. Enter the same value in the Audience URI (SP Entity ID) field.
8. Click Next.
9. Select the Feedback option that applies to you and click Finish. The Sign On page for the newly created App Integration will open automatically.
10. On the right of the page, click View SAML setup instructions.
11. In the page that opens, you will find the values you need for SSO Setup.
12. The certificate will be downloaded as a .cert file. Change its extension to a .pem file before uploading it in the Own Data Platform.
13. Enter these values in the corresponding fields in the Own Data Platform.
14. (Optional) To enable SP-Initiated sign in, enable the SP-Initiated checkbox, copy the Identity Provider Sign-On URL value from Okta and paste it into the IdP SSO URL field.
15. Click Next. It may take a few minutes to verify your settings.
16. Once your settings are verified, the IdP Parameters will be displayed.
17. In the Okta application, open the General page of the App Integration you created.
18. In the SAML Settings section, click Edit.
19. Click Next.
20. Enter the IdP Parameters from the Own Data Platform in the corresponding fields.
21. In the Name ID format drop-down, select EmailAddress.
22. In the Application username, select Email.
23. Click Next.
24. Click Finish.