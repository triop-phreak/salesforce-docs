---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2947ed3205db77e03ba9e7031925081723ee96f6e05eee165c3ab4e42f9e452
title: Objects and SOAP API Calls and Headers for Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/concepts/soap-apex.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/soap-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fae323bbed96bcab6813c8d90793f2a4631613a564a0d897892097affc47aff
products:
  - Salesforce Platform
---

# Objects and SOAP API Calls and Headers for Apex

These Salesforce Objects and SOAP API calls and headers are available by default for Apex. For information on all other SOAP API calls, including those that can be used to extend or implement any existing Apex IDEs, contact your Salesforce representative.

Apex class methods can be exposed as custom SOAP Web service calls. This allows an external application to invoke an Apex Web service to perform an action in Salesforce. Use the `webservice` keyword to define these methods. For more information, see [Considerations for Using the `webservice` Keyword](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_web_services_methods_considerations.htm).

Any Apex code saved using SOAP API calls uses the same version of SOAP API as the endpoint of the request. For example, if you want to use SOAP API version 68.0 , use endpoint 68.0:

```nolang
https://MyDomain.salesforce.com/services/Soap/s/68.0
```

These Salesforce objects are available for Apex.

- [ApexTestQueueItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextestqueueitem.htm)
- [ApexTestResult](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextestresult.htm)
- [ApexTestResultLimits](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextestresultlimits.htm)
- [ApexTestRunResult](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextestrunresult.htm)

Use these SOAP API calls to deploy your Apex.

- [`compileAndTest()`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_compileandtest.htm)
- [`compileClasses()`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_compileclasses.htm)
- [`compileTriggers()`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_compiletriggers.htm)
- [`executeanonymous()`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_executeanonymous.htm)
- [`runTests()`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_runtests.htm)

All these calls take Apex code that contains the class or trigger, as well as the values for any fields that need to be set.

These SOAP headers are available in SOAP API calls for Apex.

- [`DebuggingHeader`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_debuggingheader.htm)
- [`PackageVersionHeader`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_packageversionheader.htm)

**See Also**

- [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm)
