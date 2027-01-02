---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94e7276961a5c9e969706a7093bd32c5669465d3d650acd5a087ac1ffc2f7491
title: MatchRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/objects/sforce-api-objects-matchrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-objects-matchrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60c3d6f29558581b91fc0be19bf9aff677318ded54275bd2400809150693bcec
products:
  - Salesforce Platform
---

# MatchRecord

Represents a duplicate record detected by a matching rule.

## Fields

### `additionalInformation`

**Type:** [AdditionalInformationMap](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-objects-additionalinformationmap.md)

**Description:** Other information about matched records.

### `fieldDiffs`

**Type:** [FieldDiff](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-objects-fielddiff.md#fielddiff)[]

**Description:** Matching rule fields and how each field value compares for the duplicate and its matching record.

### `matchConfidence`

**Type:** double

**Description:** The ranking of how similar a matched record’s data is to the data in your request. Must be equal to or greater than the value of the `minMatchConfidence` specified in your request. Returns `-1` if unused.

### `record`

**Type:** sObject

**Description:** The fields and field values for the duplicate record.

## Usage

MatchRecord and its constituent objects are available to organizations that use duplicate rules.

Each MatchRecord represents a duplicate detected when a record is saved. There can be multiple MatchRecord objects for a saved record if multiple duplicates are detected.

## Java Sample

Here is a sample that shows how to display the ID and type of all duplicates detected when a lead is saved. See [DuplicateResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-objects-duplicateresult.md) for a full code sample that shows how to block users from entering duplicate leads and display an alert and a list of duplicates.



```class
for (MatchRecord mr : m.getMatchRecords()) {
    System.out.println("Your record matched " + mr.getRecord().getId() + " of type "
        + mr.getRecord().getType());
    System.out.println("The match confidence is " + mr.getMatchConfidence());
}
```
