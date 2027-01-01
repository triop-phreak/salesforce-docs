---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4913c23435dbf0a131124b1b8aa1565eb86a011b78c230e03e4d82b1a7c01792
title: SubmitParameters Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_pref_center_SubmitParameters.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_pref_center_SubmitParameters.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b71fbe9b6d115aa7bc17e083aa5b1a727244d5e9073e0e6c1e154832d91ae011
description: Retrieve record ID information to use with your submit-form handler.Returns the untokenized version of the record ID.
---
# SubmitParameters Class

Retrieve record ID information to use with your submit-form handler.

## Namespace

[Pref\_center](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_pref_center.htm "The Pref_center namespace provides an interface, classes, and methods to create and retrieve data in forms in Preference Manager. Preference Manager, previously called Preference Center, is a feature within the Privacy Center app.")

## Example

String userId = submitParams.getRecordId();

User user = \[SELECT Id, AboutMe FROM User WHERE Id=:userId WITH USER\_MODE\];

- **[SubmitParameters Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_pref_center_SubmitParameters.htm#apex_pref_center_SubmitParameters_methods)**

## SubmitParameters Methods

The following are methods for SubmitParameters.

- **[getRecordId()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_pref_center_SubmitParameters.htm#apex_pref_center_SubmitParameters_getRecordId)**  
    Returns the untokenized version of the record ID.

### getRecordId()

Returns the untokenized version of the record ID.

#### Signature

public String getRecordId()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")