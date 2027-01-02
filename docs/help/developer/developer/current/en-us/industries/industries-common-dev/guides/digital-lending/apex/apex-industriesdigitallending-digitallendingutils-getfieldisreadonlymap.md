---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1eb4a5e1b6701ae6508ce1d58baf6de1d0426c3a1a44f78a6547dc516dccd61e
title: getFieldIsReadOnlyMap(entityName, fieldNames)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/apex/apex-industriesdigitallending-digitallendingutils-getfieldisreadonlymap.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-industriesdigitallending-digitallendingutils-getfieldisreadonlymap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0eaac818d607f1cde941710fb875c8a25efb38186f4e04199e2b9f5a5fc43c6
products:
  - Industry Solutions
---

# `getFieldIsReadOnlyMap(entityName, fieldNames)`

Accepts an entity's name and a list of its fields as input, and returns a value indicating whether the fields are read-only.

## Signature

`public Map<String, Boolean> getFieldIsReadOnlyMap(String entityName, Set<String> fieldNames)`

## Parameters

- _entityName_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Name of the entity to retrieve field information for.

- _fieldNames_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    List of field names to determine if they are read-only.

## Return Value

Type:Map\<String, Boolean>

Returns the fields that are read only.

## Usage

Create a set of field names to identify the Field Level Security (FLS) for, and pass this set as an argument to the method, along with the name of the entity to which the fields belong.



```apex
Set<String> applicantFieldsForFLS = new Set<String> {'birthdate', 'email', 'phone', 'firstname', 'lastname'};
Map<String, Boolean> flsInfo = DigitalLendingUtils.getFieldIsReadOnlyMap('Applicant', applicantFieldsForFLS);
```
