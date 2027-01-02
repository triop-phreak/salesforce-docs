---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 378d77c1adf932cc7178ba7317bb5de96a0aab4a28c45de768bf6d8e5727c51d
title: FieldDiff
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/objects/sforce-api-objects-fielddiff.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-objects-fielddiff.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80106887354d78f56cb6b1fcd7270f977b24894d20d80c6b54dd2ab0ce1dd858
products:
  - Salesforce Platform
---

# FieldDiff

Represents the name of a matching rule field and how the values of the field compare for the duplicate and its matching record.

## Fields

### `difference`

**Type:** differenceType

**Description:** How the values of the matching rule field compare for the duplicate and its matching record. Possible values include:

- `Same`: Indicates the field values match exactly.
- `Different`: Indicates that the field values do not match.
- `Null`: Indicates that the field values are a match because both values are blank.

### `name`

**Type:** string

**Description:** The name of a field on a matching rule that detected duplicates.

## Java Sample

Here is a sample that shows how to display the matching rule field differences when a duplicate is detected. See [DuplicateResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-objects-duplicateresult.md#duplicateresult) for a full code sample that shows how to block users from entering duplicate leads and display an alert and a list of duplicates.



```class
for (FieldDiff f : mr.getFieldDiffs()) {
    System.out.println("For field " + f.getName() + " field difference is "
        + f.getDifference().name());
}
```
