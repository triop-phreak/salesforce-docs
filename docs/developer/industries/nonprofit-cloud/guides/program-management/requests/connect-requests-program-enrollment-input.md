---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f95e3d5802a69b4eaf7eacdfc80b4b1376a2596c9c805a95fbbd243aea05fc5
title: Program Enrollment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/requests/connect-requests-program-enrollment-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-program-enrollment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91a623ef477fbab6e488be4f23b7bb293d98aa70f08319b57b94a43c816b8778
products:
  - Nonprofit
---

# Program Enrollment Input

Input representation of the enrollee for the program.

## Root XML Tag

`<ProgramEnrollmentsDTO>`

## Properties

| Name              | Type   | Description                                                                        | Required or Optional | Available Version |
| ----------------- | ------ | ---------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `applicationDate` | String | The date when the enrollee applied to the program.                                 | Optional             | 57.0              |
| `endDate`         | String | The end date of the enrollment in the program.                                     | Optional             | 57.0              |
| `id`              | String | The ID of the enrollee record. The enrollee can either be a contact or an account. | Required             | 57.0              |
| `startDate`       | String | The start date of the enrollment in the program.                                   | Optional             | 57.0              |
| `status`          | String | The enrollment status of the enrollee for the program.                             | Optional             | 57.0              |
