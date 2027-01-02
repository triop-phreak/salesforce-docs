---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 906c519ec20f2a24e6fb33f4c7173fec5322d0bb23faa07d06c40abc6ffb0994
title: Sustainability Date Issue Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/responses/connect-responses-sustainability-date-issue.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-responses-sustainability-date-issue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00567179e661a924c00b90d47c100889cfd51ca98288e3fd0666d3da6061b809
products:
  - Net Zero
---

# Sustainability Date Issue Output

Output representation for sustainability date issue request.

## JSON Example


```nolang
{
   "code":0,
   "message":"The date issues for the energy use records were identified.",
   "missingDatesRecords":[
      "7LKRM000000RsGQ4A0",
      "7LKRM000000RsGV4A0"
   ],
   "outOfDateRangeRecords":[
      
   ],
   "overlappingDatesRecords":[
      
   ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|Integer|Response code.|Small, 55.0|55.0|
|`message`|String|Response message indicating whether the API request is successful or not.|Small, 55.0|55.0|
|`missingDatesRecords`|String[]|List of record IDs for which either the start or the end date is missing.|Small, 55.0|55.0|
|`outOfDateRangeRecords`|String[]|List of record IDs for which either the start or the end date is outside the Carbon Footprint (CF) date range.|Small, 55.0|55.0|
|`overlappingDatesRecords`|String[]|List of record IDs that have a start date or end date that overlaps with the dates of other records associated with the same Carbon Footprint.|Small, 55.0|55.0|

