---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7793fe73fbcd477300fe08445884c5e2c047faf9864f97dce1b797b34472f5d3
title: Introduction to Apex REST
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/rest/apex-rest-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-rest-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b8e1e79ed40b704082ab5365330e65401a26bf0ff755d408d68d3c6d981730e
products:
  - Salesforce Platform
---

# Introduction to Apex REST

You can expose your Apex class and methods so that external applications can access your code and your application through the REST architecture. This is done by defining your Apex class with the `@RestResource` annotation to expose it as a REST resource. Similarly, add annotations to your methods to expose them through REST. For example, you can add the `@HttpGet` annotation to your method to expose it as a REST resource that can be called by an HTTP `GET` request. For more information, see [Apex REST Annotations](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotations-rest.md)

These are the classes containing methods and properties you can use with Apex REST.

| Class                                                                                                                           | Description                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [RestContext Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_restcontext.htm) | Contains the `RestRequest` and `RestResponse` objects.                                              |
| [`request`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_restcontext.htm)         | Use the `System.RestRequest` class to access and pass request data in a RESTful Apex method.        |
| [`response`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_restcontext.htm)        | Represents an object used to pass data from an Apex RESTful Web service method to an HTTP response. |

## Governor Limits

Calls to Apex REST classes count against the organization's API governor limits. All standard Apex governor limits apply to Apex REST classes. For example, the maximum request or response size is 6 MB for synchronous Apex or 12 MB for asynchronous Apex. For more information, see [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/limits/apex-gov-limits.md).

## Authentication

Apex REST supports these authentication mechanisms:

- OAuth 2.0
- Session ID

See _[Step Two: Set Up Authorization](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/quickstart_oauth.htm)_ in the _REST API Developer Guide_.
