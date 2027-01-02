---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 871794d2f1f0cf4b4b478ef7ebd813bde4b022409cc1f3fd4dc6b382399222b0
title: Decision Matrix Rows Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-decision-matrix-rows-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-rows-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cbe287e9ee4c8a4ae9290ac8645b7eda59f1bccf616afb256d43d8b34591d4e
products:
  - Industry Solutions
---

# Decision Matrix Rows Input

Input representation of the information to manage rows in relation to the decision matrix version.

## JSON Example

Add a row:



```nolang
{
  "rows": [
    {
      "rowData": {
        "Age": "45",
        "Gender": "F",
        "Premium": "2000"
      }
    }
  ]
}

```

Delete a row:



```nolang
{
  "rows": [
    {
      "id": "a1j5w000006D04uAAC",
      "action": "delete",
      "rowData": {
        "Age": "45",
        "Gender": "F",
        "Premium": "2000"
      }
    }
  ]
}

```

Update a row:



```nolang
{
  "rows": [
    {
      "id": "a1j5w000006D04uAAC",
      "action": "update",
      "rowData": {
        "Age": "45",
        "Gender": "F",
        "Premium": "1500"
      }
    }
  ]
}

```

Add row using a CSV file:



```nolang
{
   "fileId" : "f1j5w000005D04uFGC"
}
```

## Properties

| Name     | Type                                                                         | Description                                                                                                                                                                                                                                                  | Required or Optional                                                                       | Available Version |
| -------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ----------------- |
| `fileId` | String                                                                       | The ID of the [Content Document Version](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentversion.htm) that contains the rows details to be added or updated in a decision matrix version. | Optional<br>Note: This field is required if you’re using a CVS file to add or update rows. | 53.0              |
| `rows`   | [Decision Matrix Row Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-row-input.md)[] | List of rows to be added, updated, or deleted in a decision matrix version.                                                                                                                                                                                  | Required                                                                                   | 53.0              |
