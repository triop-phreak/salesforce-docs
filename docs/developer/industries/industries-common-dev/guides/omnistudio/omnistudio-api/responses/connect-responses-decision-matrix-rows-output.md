---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f70f0c2599915f6dc80963bcb1e5ced14206f8e74ececb8fa38b5fab03e61fc
title: Decision Matrix Rows Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-decision-matrix-rows-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-matrix-rows-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7268567e935913567e3e41a6ab3c24bdb9383bb4e7e8bbd045398f8ab7808a77
products:
  - Industry Solutions
---

# Decision Matrix Rows Output

Output representation of rows of a decision matrix version.

## JSON Example



```nolang

   "message" : null,
   "rows" : [ {
      "id" : "a1j5w000005D04uAAC",
      "name" : "303b5c8988601647873b4ffd247d83cb",
      "rowData" : {
         "Age" : 45,
         "Gender" : "F",
         "Premium" : 2000
      }
   } ],
   "totalRows" : 1
}
```

## Properties

| Property Name | Type                                                                            | Description                                    | Filter Group and Version | Available Version |
| ------------- | ------------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------ | ----------------- |
| `message`     | String                                                                          | The error message in case of failure.          | Small, 53.0              | 53.0              |
| `rows`        | [Decision Matrix Row Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-matrix-row-output.md)[] | The list of rows in a decision matrix version. | Small, 53.0              | 53.0              |
| `totalRows`   | Integer                                                                         | The total count of rows retrieved.             | Small, 53.0              | 53.0              |
