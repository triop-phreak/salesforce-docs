---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7659c6bb96015eb6c3d17f56765a5fec0a15865beb5beae377e3e0eef003826
title: Call APIs from Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-api-calls-apex.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-api-calls-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea718def15588a7532b5519dbf8927fc872c6b10be15816ff31f13bdd5756e96
products:
  - Salesforce Platform
---
# Call APIs from Apex

To call an API from Apex, use a named credential, which specifies the URL of a callout endpoint and its required authentication parameters.

**note:** By security policy, sessions created by Lightning components aren’t enabled for API access. This restriction prevents even your Apex code from making API calls to Salesforce. Using a named credential for specific API calls allows you to carefully and selectively bypass this security restriction.

The restrictions on API-enabled sessions aren’t accidental. Carefully review any code that uses a named credential to ensure you’re not creating a vulnerability.

Before using Apex to make an API call, see if you can make the API call from JavaScript. You can use Lightning Data Service (LDS) in JavaScript to work with data and metadata for Salesforce records. Lightning Data Service is built on top of the public User Interface API, but it only supports a subset of the API. That subset covers many of the typical use cases for working with data. You can’t make calls to Salesforce APIs other than LDS from JavaScript code.

If Lightning Data Service doesn’t support the entity you are looking to use, or if you want to use another Salesforce API, call the API from an Apex class.

**See Also**

- [Call APIs from JavaScript](https://developer.salesforce.com/docs/platform/lwc/js/js-api-calls.md)
- [_Apex Developer Guide_: Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_named_credentials.htm)
- [_Apex Developer Guide_: Invoking Callouts Using Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts.htm)
