---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f2734833a94b257e485e51f790c19cbc74898c545faee182ee8033286568f68
title: Create an SSO Application in Ping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_sso_app_for_ping.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_app_for_ping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1283737ad6419590ae528a4e9c741d6001cc488073297aaa373d3446b5b9282
description: To use Ping as your identity provider while using single sign-on, configure the correct settings for your app integration.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create an SSO Application in Ping

To use Ping as your identity provider while using single sign-on, configure the correct settings for your app integration.

Refer to [Documentation for Ping Federate](https://docs.pingidentity.com/bundle/pingfederate-93/page/izq1564070604202.html) and [Documentation for Ping Identity](https://docs.pingidentity.com/pingone/p1_cloud__platform_main_landing_page.html).

1. Open the Ping application.
2. Go to Applications and select Applications from the sidebar.
3. Click the + sign next to Applications.
4. In the Add Application screen, enter the Application Name and Description.
5. Under Application Type, select SAML Application.
6. Click Configure.
7. Under SAML Configuration, select Manually Enter.
8. In the ACS URLs field, enter any URL (it will be replaced with the correct parameter later on).
9. Enter any value in the Entity ID field.
10. Click Save.
11. Navigate to the newly created application's Configuration tab.
12. Click Download Signing Certificate. Download the certificate as a .pem file.
13. Sometimes the file will save as a .crt. Manually replace the extension with .pem.
14. In the Own Data Platform, paste the Issuer ID into the Identity Provider Issuer field, upload the certificate.
15. (Optional) To enable SP-Initiated sign in, enable the SP-Initiated checkbox, copy the Initiate Single Sign-On (SSO) URL value from Ping and paste it into the IdP SSO URL field.
16. Click Next. It may take a few minutes to verify your settings.
17. Once your settings are verified, the IdP Parameters will be displayed.
18. In Ping, open the app you created and open the Configuration tab. Click the Edit icon and scroll down to SAML Settings.
19. Enter the IdP Parameters from the Own Data Platform in the corresponding fields:
    
     
    | Parameter in Own | Parameter in Ping |
    | --- | --- |
    | Audience URI (SP Entity ID) | Entity ID |
    | Single Sign-On URL | ACS URLs |
    | Default RelayState | Application URL (This field only appears when the SSO application is in edit mode.) |
20. Select emailAddress as the Subject NameID format.
21. Click Save.