---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6340dadffd3b5133e3f523d17f9bee6e07f814fe42fb437796cdb815c7e84311
title: Clause Versions Bulk Update Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/responses/connect-responses-compliance-bulk-update-response.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-compliance-bulk-update-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9be8aaacfd9c31233083dd19de53065416786ce6dc638f591bbc88ed3b266e5
products:
  - Industry Solutions
---

# Clause Versions Bulk Update Response

Output representation of the details to asynchronously bulk update the status of the clause version records.

## JSON Example



```nolang
{
  "message": "The bulk update is submitted and queued for processing.",
 "status": "Processing"
}

```

## Properties

| Property Name | Type   | Description                                                                                                                                                                              | Filter Group and Version | Available Version |
| ------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `message`     | String | Error message when a bulk update operation fails.                                                                                                                                        | Big, 65.0                | 65.0              |
| `status`      | String | Status of the async bulk update operation. Valid values are:<ul><li>`Error`—Indicates that the request failed.</li><li>`Processing`—Indicates that the async job is submitted.</li></ul> | Big, 65.0                | 65.0              |
