---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0741c105a560c3a3461c81fe2b14cf8e9fba4fab6701ce77bf3b72353fe04d6c
title: Objects, Fields, and Field Data and the Partner WSDL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/partner/sforce-api-partner-objects.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f88f5835ca21ef610807784112dbb4c5f3d161cc629151925486bc622744633a
products:
  - Salesforce Platform
---

# Objects, Fields, and Field Data and the Partner WSDL

The enterprise WSDL file defines all the specific objects (such as Account and Contact) in a Salesforce org. In contrast, the partner WSDL file defines a single, generic object (sObject) that represents all the objects. For a particular object, its type is defined in the `name` field in the returned DescribeSObjectResult.

With the partner WSDL, your client application code handles fields as arrays of name-value pairs that represent the field data. When referring to the name of an individual field, use the value in its `name` field of the Field type in the DescribeSObjectResult.

Languages vary in the way they handle name-value pairs and map typed values to the primitive XML data types defined in SOAP messages. With the enterprise WSDL, the mapping is handled implicitly. With the partner WSDL, however, you manually manage values and data types when building client applications. Specify the object type before you assign field values. When specifying the value of a particular field, use a value that is valid for the field (range, format, and data type). Make sure that you understand the mapping between data types in your programming language and XML primitive data types. See [SOAPType](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describesobjects-describesobjectresult.md#soaptype) for more information.
