---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d07aa660009102da843ba93d2d48124fdc09bd270542235040251058664279a
title: Program Enrollments Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/requests/connect-requests-program-enrollments-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-program-enrollments-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b21623fd44a77b615c9f11daec5619b06d4a3d3d2f88904689239799d8da4bb2
products:
  - Nonprofit
---

# Program Enrollments Input

Input representation of the request to enroll or update participants in a program.

## Root XML Tag

`<ProgramEnrollmentsInputRepresentation>`

## Properties

| Name        | Type                                                                       | Description                                                                                                                                                                                                                                                                                                                                                               | Required or Optional | Available Version |
| ----------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `enrollees` | [Program Enrollment Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-program-enrollment-input.md)[] | {% future %}List of contacts or accounts to be added as program enrollees or program enrollment records to be updated.<br/>{% endfuture %} The list of program enrollments that need to be added or updated.<br/> For POST, the enrollments you want to add can either be a contact or an account.<br/> For PUT, specify the program enrollments that need to be updated. | Required             | 57.0              |
