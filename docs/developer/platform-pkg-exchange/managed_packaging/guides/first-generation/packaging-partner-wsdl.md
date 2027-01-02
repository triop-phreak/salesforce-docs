---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efdacc741873e0e71baa449067e3160f4ef69d5b558269d45993d6ad523d11e3
title: About the Partner WSDL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/packaging-partner-wsdl.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-partner-wsdl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e341c5eb1decddbd4e16c9880661f0364f3c9a898416baf25470213e7ed08b86
products:
  - AppExchange
---

# About the Partner WSDL

The Partner Web Services WSDL is used for client applications that are metadata-driven and dynamic in nature. It’s particularly—but not exclusively—useful to Salesforce partners who are building client applications for multiple organizations.

As a loosely typed representation of the Salesforce data model that works with name-value pairs of field names and values instead of specific data types, it can be used to access data within any organization. This WSDL is most appropriate for developers of clients that can issue a query call to get information about an object before the client acts on the object. The partner WSDL document needs to be downloaded and consumed only once per version of the API.

For more information about the Partner WSDL, see [Using the Partner WSDL](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_partner.htm) in _SOAP API Developer Guide_.
