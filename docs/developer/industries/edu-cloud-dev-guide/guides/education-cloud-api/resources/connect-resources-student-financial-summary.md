---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcf1438e1f4ff789ac5e7dd7b1215efe7daa83cd653f2853a40cd123f7832992
title: Student Financial Summary (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/resources/connect-resources-student-financial-summary.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-resources-student-financial-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89f363f2e7f22bd707468f69f7723e9f5543c6839cca25f10d8a7eefe6ea2c8d
products:
  - Education
---

# Student Financial Summary (GET)

Returns a student's financial summary for an academic interval.

## Resource



```nolang
/connect/education/student-financials/financial-summary/{contactId}
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/education/student-financials/financial-summary/{contactId}
```

## Available Version

68.0

## Special Access Rule

Requires the Student Financials permission. Experience Cloud users require the Student Financials community permission.

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name       | Type   | Description                                                                                                                                              | Required or Optional | Available Version |
| -------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contactId`          | String | The ID of the contact whose financial summary is returned.                                                                                               | Required             | 68.0              |
| `academicIntervalId` | String | The ID of the academic year, term, or session used to scope the financial summary. If omitted, defaults to the student's current enrolled academic year. | Optional             | 68.0              |

## Response Body for GET

[Student Financial Summary](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-financial-summary-output.md)
