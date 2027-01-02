---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98f7e8068144057128a608cb51c575ce4fc91d0e02eea025da1ddf183ddef3e1
title: Invoking Callouts Using Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/callouts/apex-callouts.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0b420043be9a920be830d54fc3197924004b40493a8da32c1b3ecb715c9601b
products:
  - Salesforce Platform
---

# Invoking Callouts Using Apex

An Apex callout enables you to tightly integrate your Apex with an external service by making a call to an external Web service or sending a HTTP request from Apex code and then receiving the response. Apex provides integration with Web services that utilize SOAP and WSDL, or HTTP services (RESTful services).

**note:** Before any Apex callout can call an external site, that site must be registered in the Remote Site Settings page, or the callout fails. Salesforce prevents calls to unauthorized network addresses.

If the callout specifies a named credential as the endpoint, you don’t need to configure remote site settings. A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. To set up named credentials, see “Define a Named Credential” in the Salesforce Help.

To learn more about the types of callouts, see:

- [SOAP Services: Defining a Class from a WSDL Document](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-wsdl2apex.md)
- [Invoking HTTP Callouts](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-http.md)
- [Asynchronous Callouts for Long-Running Requests](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-overview.md)

**tip:** Callouts enable Apex to invoke external web or HTTP services. [Apex Web services](https://developer.salesforce.com/docs/platform/apex-dev/references/webservices/apex-web-services.md) allow an external application to invoke Apex methods through Web services.

- [Adding Remote Site Settings](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-remote-site-settings.md)

- [Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials.md)


    A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. Salesforce manages all authentication for Apex callouts that specify a named credential as the callout endpoint so that your code doesn’t have to. You can also skip remote site settings, which are otherwise required for callouts to external sites, for the site defined in the named credential.

- [SOAP Services: Defining a Class from a WSDL Document](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-wsdl2apex.md)

- [Invoking HTTP Callouts](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-http.md)

- [Using Certificates](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-client-certs.md)

- [Callout Limits and Limitations](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-timeouts.md)

- [Make Long-Running Callouts with Continuations](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-overview.md)


    Use asynchronous callouts to make long-running requests from a Visualforce page or a Lightning component to an external Web service and process responses in callback methods.
