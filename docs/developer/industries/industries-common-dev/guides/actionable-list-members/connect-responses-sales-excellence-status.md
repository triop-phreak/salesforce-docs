---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 585751f45f42ba13fc383d65197383d0b78f5242732bff5c63f3f9777d0d0f37
title: Sales Excellence Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-responses-sales-excellence-status.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-sales-excellence-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a844a28326720d2a53fcadedfc32389e6269ca1ce4ae2ddb8d082ac208646a43
products:
  - Industry Solutions
---

# Sales Excellence Status

Output representation to show the status of the assignment API request.

## JSON Example



```nolang
{
  "status": {
    "code": 200,
    "message": "The actionable list is assigned successfully."
  }
}
```

## Properties

| Property Name | Type    | Description                         | Filter Group and Version | Available Version |
| ------------- | ------- | ----------------------------------- | ------------------------ | ----------------- |
| `code`        | Integer | Response status code                | Small, 57.0              | 57.0              |
| `message`     | String  | Message of the response status code | Small, 57.0              | 57.0              |
