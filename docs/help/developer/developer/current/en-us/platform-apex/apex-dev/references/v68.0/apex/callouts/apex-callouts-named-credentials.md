---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2a9ca1c2515f7c01c5252a1dc0089bb2ae1d2468a4b83b82babdd977bd1420e
title: Named Credentials as Callout Endpoints
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/callouts/apex-callouts-named-credentials.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baaac57c99f0098b6157c396d21d09742090d14a8aa6ba1100f017f831a27e68
products:
  - Salesforce Platform
---

# Named Credentials as Callout Endpoints

A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. Salesforce manages all authentication for Apex callouts that specify a named credential as the callout endpoint so that your code doesn’t have to. You can also skip remote site settings, which are otherwise required for callouts to external sites, for the site defined in the named credential.

Named Credentials also include an OutboundNetworkConnection field that you can use to route callouts through a private connection. By separating the endpoint URL and authentication from the callout definition, named credentials make callouts easier to maintain. For example, if an endpoint URL changes, you update only the named credential. All callouts that reference the named credential simply continue to work.

If you have multiple orgs, you can create a named credential with the same name but with a different endpoint URL in each org. You can then package and deploy—on all the orgs—one callout definition that references the shared name of those named credentials. For example, the named credential in each org can have a different endpoint URL to accommodate differences in development and production environments. If an Apex callout specifies the shared name of those named credentials, the Apex class that defines the callout can be packaged and deployed on all those orgs without programmatically checking the environment.

To reference a named credential from a callout definition, use the named credential URL. A named credential URL contains the scheme `callout:`, the name of the named credential, and an optional path. For example,`callout:`_My_Named_Credential_`/`_some_path_.

You can append a query string to a named credential URL. Use a question mark (?) as the separator between the named credential URL and the query string. For example: `callout:`_My_Named_Credential_`/`_some_path_`?format=json`.

## Example

In the following Apex code, a named credential and an appended path specify the callout’s endpoint. _My_Named_Credential_ and _some_path_ are placeholder values.



```apex
HttpRequest req = new HttpRequest();
req.setEndpoint('callout:My_Named_Credential/some_path');
req.setMethod('GET');
Http http = new Http();
HTTPResponse res = http.send(req);
System.debug(res.getBody());

```

The referenced named credential specifies the endpoint URL and an external credential that specifies authentication settings.

![Named credential detail page](https://developer.salesforce.com/media/apex-dev/named_creds_as_callout_endpoints_04.png)

The Apex code remains the same no matter what authentication you use. The authentication settings differ in the external credential, which references an authentication provider that’s defined in the org.

![Named credential authentiation settings with OAuth options](https://developer.salesforce.com/media/apex-dev/named_creds_as_callout_endpoints_auth_03.png)

In contrast, let’s see what the Apex code looks like without a named credential. Notice that the code becomes more complex to handle authentication, even if we stick with basic password authentication. Coding OAuth is even more complex and is an ideal use case for named credentials. _https://my_endpoint.example.com/some_path_, _myname_, and _mypwd_ are placeholder values.



```apex
HttpRequest req = new HttpRequest();
req.setEndpoint('https://my_endpoint.example.com/some_path');
req.setMethod('GET');

// Because we didn't set the endpoint as a named credential,
// our code has to specify:
// - The required username and password to access the endpoint
// - The header and header information

String username = 'myname';
String password = 'mypwd';

Blob headerValue = Blob.valueOf(username + ':' + password);
String authorizationHeader = 'BASIC ' +
EncodingUtil.base64Encode(headerValue);
req.setHeader('Authorization', authorizationHeader);

// Create a new http object to send the request object
// A response object is generated as a result of the request

Http http = new Http();
HTTPResponse res = http.send(req);
System.debug(res.getBody());

```

- [Custom Headers and Bodies of Apex Callouts That Use Named Credentials](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials-custom-headers-bodies.md)


    Salesforce generates a standard authorization header for each callout to a named-credential-defined endpoint, but you can disable this option. Your Apex code can also use merge fields to construct each callout’s HTTP header and body.

- [Merge Fields for Apex Callouts That Use Named Credentials](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials-merge-fields.md)


    To construct the HTTP headers and request bodies of callouts to endpoints that are specified as named credentials, use these merge fields in your Apex code.

**See Also**

- [Invoking Callouts Using Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts.md)
- [_Salesforce Help:_ Named Credentials](https://help.salesforce.com/HTViewHelpDoc?id=named_credentials_about.htm)
- [_Salesforce Help:_ Authentication Providers](https://help.salesforce.com/apex/HTViewHelpDoc?id=sso_authentication_providers.htm)
- [_Named Credentials Developer Guide_: Get Started with Named Credentials](https://developer.salesforce.com/docs/platform/named-credentials/guide/get-started.html)
- [_Named Credentials Developer Guide_: Named Credential API Links](https://developer.salesforce.com/docs/platform/named-credentials/references/named-credentials-reference/nc-api-links.html)
