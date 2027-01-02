---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 542ba41e2950565a17156241998f4ffc15f615d6d22e733cee40ebcd0cb0389b
title: match()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/utils/sforce-api-calls-match.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-match.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1af8875a623bbae297a5f9f7bb6e24da92d688a114a25911ec293d70cfb723e8
products:
  - Salesforce Platform
---

# `match()`

Evaluates sObjects provided as an input for matches among Leads, using the matching rule specified in the input MatchOptions. This call can be used only with the Standard Matching Rule for Leads on Accounts.

This operation is available in API versions 42.0 and later, in **Professional**, **Enterprise**, **Performance**, and **Unlimited** Editions with **Pardot Pro** or **Pardot Ultimate** Edition.

## Syntax

```nolang
MatchResult[] callResults = connection.match(SObject[] inputSObjectArray, MatchOptions
   matchOptions);
```

## Arguments

| Name              | Type                                                          | Description                                                       |
| ----------------- | ------------------------------------------------------------- | ----------------------------------------------------------------- |
| inputSObjectArray | Array of sObject                                              | A list of sObjects to evaluate for matches.                       |
| matchOptions      | [MatchOptions](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-matchoptions.md#matchoptions) | Options, such as the match rule, used during the match operation. |

## Response

[MatchResult](https://developer.salesforce.com/docs/platform/api/objects/sforce-api-objects-matchresult.md#matchresult)
