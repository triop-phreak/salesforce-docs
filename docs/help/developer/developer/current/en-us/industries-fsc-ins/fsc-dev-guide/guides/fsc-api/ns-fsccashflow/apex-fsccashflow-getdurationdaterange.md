---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97609b653aa4321286fef6a2427913166b1552323071bedee90bf4ad5683468c
title: GetDurationDateRange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fsccashflow/apex-fsccashflow-getdurationdaterange.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-getdurationdaterange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4993861ed52c6d1f6cd6eb0c6f23eaf8b210fc77eaa682a0533753a18528f285
products:
  - Financial Services
---

# `GetDurationDateRange`

Returns the start and end date given a duration.For example, if you input the number 3 on the date 10/29/2024, it will return a start date of 7/1/2024 and an end date of 10/1/2024.

## Signature

`call(String action, Map<String, Object> args`

## Return Value

Returns the start and end date for a specified duration.

## Examples

Output JSON example of the actions are as follows.

Output format:


```json
{
          "DurationStartDate": "2024-02-02T00:00:00.000Z",
          "DurationEndDate": "2024-05-02T00:00:00.000Z"
        }                        
```

