---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2996f2d9b2dade17add18167e88fbfc7f6c26d99cdedc6ba3b2f72f46bd6882f
title: Patient Communication Language
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-patient-communication-language-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-patient-communication-language-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2fbe3c0346622e30dacff8e0e887d6629764154b781f721883581d6691aaaa1
products:
  - Life Sciences
---

# Patient Communication Language

The output representation of the PersonLanguage records that represent the communication preferences of a person.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additional​Information`|[Custom Field Value](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-custom-field-value-output.md)[]|The data stored in any custom fields as specified in the input request.|Small, 53.0|53.0|
|`language`|String|The language specified for communication.|Small, 53.0|53.0|
|`message`|String|A message with any errors that can encounter while processing the request.|Small, 53.0|53.0|
|`preferenceRank`|Integer|The ranked order of preference the person has for being communicated with using the language.|Small, 53.0|53.0|
|`salesforceId`|String|The Salesforce ID of the PersonLanguage record that represents the communication preferences of a person.|Small, 53.0|53.0|

