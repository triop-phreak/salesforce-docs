---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e4d2d642915b44b0434e6942b2e787c55f80b2aabc5318e02c4095cdb1e4fd1
title: Student Academic Charges (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/resources/connect-resources-student-academic-charges.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-resources-student-academic-charges.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b28ef82222187da601e8fdc609c68e80954f83324b305986667c8c472ec3587
products:
  - Education
---

# Student Academic Charges (GET)

Returns a student's academic charges for an academic interval.

## Resource



```nolang
/connect/education/student-financials/academic-charges/{contactId}
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/education/student-financials/academic-charges/{contactId}
```

## Available Version

68.0

## Special Access Rule

Requires the Student Financials permission. Experience Cloud users require the Student Financials community permission.

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name       | Type   | Description                                                                                                                                             | Required or Optional | Available Version |
| -------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contactId`          | String | The ID of the contact whose academic charges are returned.                                                                                              | Required             | 68.0              |
| `academicIntervalId` | String | The ID of the academic year, term, or session used to scope the academic charges. If omitted, defaults to the student's current enrolled academic year. | Optional             | 68.0              |

## Response Body for GET

[Student Academic Charges](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-academic-charge-output.md)
