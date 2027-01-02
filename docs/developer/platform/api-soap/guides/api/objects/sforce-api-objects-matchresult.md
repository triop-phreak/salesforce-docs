---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc15ab827ac5b0aa64d3b280b85a654d6489f94672510c621585136c3c7d90f3
title: MatchResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/objects/sforce-api-objects-matchresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-objects-matchresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 698f1329bb8e7797520c3a209f28634eb31ce65016dc18a3091290e8e2e3cb59
products:
  - Salesforce Platform
---

# MatchResult

Represents the duplicate results for a matching rule.

A MatchResult object has these fields.

| Field          | Type                                                                     | Description                                                                                       |
| -------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `errors`       | [Error](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#error)[] | Errors that occurred during matching for the matching rule.                                       |
| `entityType`   | string                                                                   | The entity type of the matching rule.                                                             |
| `matchEngine`  | string                                                                   | The match engine for the matching rule.                                                           |
| `matchRecords` | [MatchRecord](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-objects-matchrecord.md#matchrecord)[]           | Information about the duplicates detected by the matching rule.                                   |
| `rule`         | string                                                                   | The developer name of the matching rule that detected duplicates.                                 |
| `size`         | int                                                                      | The number of duplicates detected by the matching rule.                                           |
| `success`      | boolean                                                                  | `true` if the matching rule successfully ran. `false` if there’s an error with the matching rule. |

## Usage

MatchResult and its constituent objects are available to organizations that use duplicate rules.

There’s one MatchResult for each saved record that has duplicates. The MatchResult contains all duplicates for that saved record.

## Java Sample

Here’s a sample that shows how to display the ID and type of all duplicates detected when leads are saved. See [DuplicateResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-objects-duplicateresult.md#duplicateresult) for a full code sample that shows how to block users from entering duplicate leads and display an alert and a list of duplicates.



```class
for (MatchResult m : dupeResult.getMatchResults()) {
    if (m.isSuccess()) {
        System.out.println("The match rule that was triggered was " + m.getRule());
        for (MatchRecord mr : m.getMatchRecords()) {
            System.out.println("Your record matched " + mr.getRecord().getId() + " of type "
                + mr.getRecord().getType());
            System.out.println("The match confidence is " + mr.getMatchConfidence());
        }
    }
}
```
