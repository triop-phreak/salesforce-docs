---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fe9c60883d83635270fb63f75424f52a749c88989f5df68b7b6247227fddba8
title: parameters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fscwmgen/recordalertactioninfo/apex-fscwmgen-recordalertactioninfo-parameters.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fscwmgen-recordalertactioninfo-parameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a1b890b3dcf7d6e172e65e323ba86a1fa6b5f49ca1d7b474d5fc6c525c8d0ce
products:
  - Financial Services
---

# `parameters`

List of parameters specified for the record alert action.

The snooze action requires the `effectiveDate` parameter. The dismiss action requires no parameters.

## Signature

`public List<String> parameters {get; set;}`



## Property Value

Type: List\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)>

