---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7197de4d26f68cb9fcbad9ec1a38d79f8542d882c29e75fd80bdcf51dbc0e787
title: Connect REST API Architecture
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_architecture.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_architecture.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68b5c571b70c74d2a835c1fb9700452d34f1de92e445df93e65cafba7d132cfb
products:
  - Salesforce Platform
---

# Connect REST API Architecture

To use Connect REST API, understand a few characteristics of its architecture, like how to authenticate, and which data formats it supports.

## Authentication

Connect REST API uses [OAuth 2.0](http://tools.ietf.org/html/draft-ietf-oauth-v2-10).

Salesforce is accessed securely using HTTPS.

## CORS (Cross-Origin Resource Scripting)

Cross-Origin Resource Sharing (CORS) allows web browsers to request resources from other origins. For example, using CORS, the JavaScript for a web application at `https://www.example.com` can request a resource from `https://www.salesforce.com`. To allow access to supported Salesforce APIs, Apex REST resources, and Lightning Out from JavaScript code in a web browser, add the requesting origin to your Salesforce CORS allowlist. See [Perform Cross-Origin Requests from Web Browsers](https://help.salesforce.com/s/articleView?id=xcloud.extend_code_cors.htm&type=5) in Salesforce Help.

## Default HTML entity encoding

Responses are minimally HTML entity-encoded by default.

Clients can request raw (unencoded) output. Set the `X-Chatter-Entity-Encoding` HTTP header in a request to `false`.

For more information, see [Response Body Encoding](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_encoding.md).

## JSON and XML support

The JavaScript Object Notation (JSON) format is supported with UTF-8. Date-time information is in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format.

XML serialization is similar to SOAP API. XML requests are supported in UTF-8 and UTF-16, and XML responses are provided in UTF-8.

Responses are in JSON format by default. To specify XML, use the HTTP header `Accept: application/xml`. (To specify JSON, use `Accept: application/json`.)

You can append either `.json` or `.xml` to the URI of any resource to specify how the return is formatted. For example, `/chatter/feeds/filter/me/001/feed-elements.xml`.

**note:** Not all features support XML.

## Localized names and times

Connect REST API localizes both the names and datetimes to the locale setting of the user. Users set their locale in their personal information. If the user hasn’t set their locale, Connect REST API uses the default locale for the organization.

Clients can use any locale available in the organization to override the default locale. To override the locale for any API request, use the Accept-Language HTTP header.

For orgs created in Summer ’23 and later, the language specified in the Accept-Language HTTP header must be the same as specified in a `language` query parameter.

**note:** ISO 8601 dates are always in GMT.

## Salesforce ID length

Salesforce IDs in response bodies are always 18-character IDs. In request bodies, you can use either 15-character IDs or 18-character IDs.

## UI Themes

Clients can use the `X-Connect-Theme` HTTP header to specify a UI theme for any API request. There are two themes, each with their own set of motif icons: `Classic` and `Salesforce1`. Theme names are case-sensitive.

## Method overriding

To override an HTTP method if you use an HTTP library that doesn’t allow overriding or setting an arbitrary HTTP method name, use the request parameter `_HttpMethod`.

```
POST https://{instanceName}/services/data/v69.0/chatter/
/chatter/users/me/conversations/03MD0000000008KMAQ
?_HttpMethod=PATCH&read=true
```

**note:** The `_HttpMethod` parameter is case-sensitive. Use the correct case for all values.
