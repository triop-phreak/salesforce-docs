---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2095a7e3293a479c59d65b11b3fded5e86b40afc471fc5deaad48c5e307e548
title: Program Enrollments (PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/resources/connect-resources-update-enroll-participants-in-program.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-update-enroll-participants-in-program.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a9326aee772691510daedb7b7fab9dcc22a9d56d59cb3e838b1570a27e08bb2
products:
  - Nonprofit
---

# Program Enrollments (PUT)

Update program enrollments.

## Resource



```nolang
/connect/program-mgmt/programs/${programId}/enrollments
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect​​/program-mgmt/programs/11Wxx0000004F3kEAE/enrollments
```

## Available Version

57.0

## HTTP Methods

PUT

## Request Body for PUT

`<ProgramEnrollmentsInputRepresentation>`

### Properties

| Name        | Type                                                                                   | Description                                                                                                                                                                                                                                                                                                                                                               | Required or Optional | Available Version |
| ----------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `enrollees` | [Program Enrollment Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/requests/connect-requests-program-enrollment-input.md)[] | {% future %}List of contacts or accounts to be added as program enrollees or program enrollment records to be updated.<br/>{% endfuture %} The list of program enrollments that need to be added or updated.<br/> For POST, the enrollments you want to add can either be a contact or an account.<br/> For PUT, specify the program enrollments that need to be updated. | Required             | 57.0              |

### JSON Example



```nolang

{
  "enrollees": {
    "enrolleeList": [
      {
        "id": "11Xxx0000004Gz5EAE",
        "status": "Enrolled",
        "endDate": "2025-05-11T13:05:23.000Z"
      },
      {
        "id": "11Xxx0000004Gz6EAE",
        "status": "Enrolled",
        "startDate": "2023-02-11T13:05:23.000Z",
        "endDate": "2024-01-12T13:05:23.000Z"
      },
      {
        "id": "11Xxx0000004Gz7EAE",
        "status": "Enrolled",
        "startDate": "2023-02-11T13:05:23.000Z",
        "applicationDate": "2023-02-11T13:05:23.000Z"
      },
      {
        "id": "11Xxx0000004Gz9EAE",
        "status": "Enrolled",
        "endDate": "2024-01-11T13:05:23.000Z",
        "applicationDate": "2023-02-12T13:05:23.000Z"
      }
    ]
  }
}
```

## Response Body for PUT

[Program Enrollments Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-program-enrollments-output.md)
