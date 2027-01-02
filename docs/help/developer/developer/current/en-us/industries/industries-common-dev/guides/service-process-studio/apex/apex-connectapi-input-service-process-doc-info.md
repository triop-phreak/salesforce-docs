---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ef13aa1f2b8811aa3f13cef8a44158d892bb25593fc954ca5dd17209f7335ef
title: ConnectApi.DocumentInfoAttributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/apex/apex-connectapi-input-service-process-doc-info.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-service-process-doc-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4e2267ed7a06ac03a8cff2d47613445667f82af13623ff8dc23ee37dbdd17cb
products:
  - Industry Solutions
---

# ConnectApi.DocumentInfoAttributes

Input for including documents in a service process.

| Name     | Type                                                                                                                                         | Description               | Required or Optional | Available Version |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | -------------------- | ----------------- |
| `Id`     | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | ID of the document.       | Required             | 57.0              |
| `Name`   | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | Name of the document.     | Required             | 57.0              |
| `TypeId` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | ID for the document type. | Optional             | 57.0              |
