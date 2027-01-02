---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 358a5237565afd9b993f0722d68d0530ecd68f181c67b8e304187855dc9cc77f
title: Mentoring Benefit Assignment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-mentoring-benefit-assignment-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-mentoring-benefit-assignment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66af7ba90e4b1e177db233877e143070b1407068869b2712dfc552a57f80e648
products:
  - Education
---

# Mentoring Benefit Assignment Input

Input representation of the request to add a provider offering’s contact ID to the benefit assignment record.

## JSON Example


```nolang
{
  "providerId": "0WqSG0000000Frt0AE"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`providerId`|String|ID of the provider offering record associated with the benefit assignment.|Required|60.0|

