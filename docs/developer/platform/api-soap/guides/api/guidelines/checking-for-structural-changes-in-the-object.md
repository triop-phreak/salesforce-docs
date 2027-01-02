---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc2855f01d7448cd34250bde4692acf387414e43e8e6db639a7b80626e718924
title: Checking for Structural Changes in the Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/guidelines/checking-for-structural-changes-in-the-object.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/checking-for-structural-changes-in-the-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 722c87e81f672091ae4d4e3daba1172d7e19a89baa78557083abd8927e09e6df
products:
  - Salesforce Platform
---

# Checking for Structural Changes in the Object

In the API, data replication only reflects changes made to object records. It does not determine whether changes have been made to the structure of objects (for example, fields added to—or removed from—a custom object). It is the responsibility of the client application to check whether the structure of a given object has changed since the last update. Before replicating data, client applications can call [`describeSObjects()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describesobjects.md) on the object, and then compare the data returned in the [DescribeSObjectResult](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describesobjects-describesobjectresult.md) with the data returned and saved from previous [`describeSObjects()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describesobjects.md) invocations.
