---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba7bee9043e0f6b587b0f3e7f1695dea7c6f7c6be003da1e6af4ca742fc04c17
title: Making API Calls from Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/apex/apex-api-calls.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-api-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 631bbe13812b760f5054a5b819886ab6c66fea9cf4c6ba4ee01dac8dbf29e844
products:
  - Salesforce Platform
---

# Making API Calls from Apex

Make API calls from an Apex controller. You can’t make Salesforce API calls from JavaScript code.

For security reasons, the Lightning Component framework places restrictions on making API calls from JavaScript code. To call third-party APIs from your component’s JavaScript code, add the API endpoint as a CSP Trusted Site.

To call Salesforce APIs, make the API calls from your component’s Apex controller. Use a named credential to authenticate to Salesforce.

**note:** By security policy, sessions created by Lightning components aren’t enabled for API access. This prevents even your Apex code from making API calls to Salesforce. Using a named credential for specific API calls allows you to carefully and selectively bypass this security restriction.

The restrictions on API-enabled sessions aren’t accidental. Carefully review any code that uses a named credential to ensure you’re not creating a vulnerability.

For information about making API calls from Apex, see the [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts.htm).

**See Also**  


-   [*Apex Developer Guide*: Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_named_credentials.htm)
-   [Making API Calls from Components](https://developer.salesforce.com/docs/platform/aura-platform/js/js-api-calls-platform.md)

