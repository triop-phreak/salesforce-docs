---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d290a657d949ce5b12ac8c1ec9524898839473d8f597389a4566e0c70e31398
title: Student Academic Invoices (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/resources/connect-resources-student-academic-invoices.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-resources-student-academic-invoices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04a1bbfaf45c0e3f6d8a383ea1903d5a9b8535c96677aa059d51738f2db791ae
products:
  - Education
---

# Student Academic Invoices (GET)

Returns a student's academic invoices, optionally filtered by settlement status.

## Resource



```nolang
/connect/education/student-financials/academic-invoices/{contactId}
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/education/student-financials/academic-invoices/{contactId}
```

## Available Version

68.0

## Special Access Rule

Requires the Student Financials permission. Experience Cloud users require the Student Financials community permission.

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name       | Type     | Description                                                                                                                                                                                    | Required or Optional | Available Version |
| -------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contactId`          | String   | The ID of the contact whose academic invoices are returned.                                                                                                                                    | Required             | 68.0              |
| `academicIntervalId` | String   | The ID of the academic year, term, or session used to scope the invoices. If omitted, defaults to the student’s current enrolled academic year.                                                | Optional             | 68.0              |
| `settlementStatus`   | String[] | The settlement statuses used to filter the invoices. Valid values are `Settled`, `Partially Settled`, `Not Settled`, and `Not Applicable`. If omitted, no settlement status filter is applied. | Optional             | 68.0              |

## Response Body for GET

[Student Academic Invoices](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-academic-invoices.md)
