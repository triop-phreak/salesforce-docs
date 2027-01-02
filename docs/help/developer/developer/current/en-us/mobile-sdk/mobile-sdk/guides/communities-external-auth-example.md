---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d8ad2dc092fa323cfdce363c0524a521bc871f0a11d6ce3a41548768c670884
title: "Example: Configure an Experience Cloud Site For Facebook Authentication"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-external-auth-example.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-external-auth-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f99c3aecdc16bdfcc044ddb3eb74c444cc08cc72948d2e10304fec2295792e1
products:
  - Mobile App
---
# Example: Configure an Experience Cloud Site For Facebook Authentication

You can extend the reach of your Experience Cloud site by configuring an external authentication provider to handle site logins.

This example extends the previous example to use Facebook as an authentication front end. In this simple scenario, we configure the external authentication provider to accept any authenticated Facebook user into the Experience Cloud site.

If your Experience Cloud site is already configured for mobile app logins, you don’t need to change your mobile app, external client app, or connected app to use external authentication. Instead, you define a Facebook app, a Salesforce Auth. Provider, and an Auth. Provider Apex class. You also make a minor change to your Experience Cloud site setup.
