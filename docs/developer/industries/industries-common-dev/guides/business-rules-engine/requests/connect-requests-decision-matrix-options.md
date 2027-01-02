---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9784d286ea1905e31d507ac8e1025488012668a2b6ce8bfaab4e6ac04c8b90bb
title: Decision Matrix Options Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-decision-matrix-options.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19a6b5315f4980b2fc8970b7d7eec11334478fcb43ae821aae03af1a313e5316
products:
  - Industry Solutions
---

# Decision Matrix Options Input

Input representation of the options used to look up a decision matrix.

## Properties

| Name            | Type   | Description                                                                                                                 | Required or Optional | Available Version |
| --------------- | ------ | --------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `effectiveDate` | String | The date from when a decision matrix version comes into effect. The date format is yyyy-mm-dd’T’hh:mm:ss’Z.                 | Optional             | 55.0              |
| `useDatesOnly`  | String | Specifies that only the date portion (yyyy-mm-dd) of the value of the effectiveDate field be used at the time of execution. | Optional             | 55.0              |
