---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d47936122b1a1423dc6020fdc132c2153a199ebb45ac79f6a7b0d72f0caa4537
title: Program Enrollments (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/resources/connect-resources-enroll-participants-in-program.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-enroll-participants-in-program.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6869232ed1683f58b4501b4937811fe8de7301678f972b1c578b1e5ca988b112
products:
  - Nonprofit
---

# Program Enrollments (POST)

Enroll participants in a program.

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

POST

## Request Body for POST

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
        "id": "003xx000004WhxNAAS"
      }
    ]
  }
}
```

## Response Body for POST

[Program Enrollments Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-program-enrollments-output.md)
