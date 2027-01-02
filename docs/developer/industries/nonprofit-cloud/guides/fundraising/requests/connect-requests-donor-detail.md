---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ebf8f4b732702028f714b42dc14788f49ea96d28a2cdcc8451e25e584e6dfb6
title: Donor Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-donor-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-donor-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c63a07d82573fd6cba614f2faac314e65493f6ade157f83b4d371795f62c2b8d
products:
  - Nonprofit
---

# Donor Details Input

Input representation of the donor details that's associated with the gift transaction.

## JSON Example



```nolang
{
  "donorType": "individual",
  "id": "0015500000WO1ZiAAL",
  "firstName": "Daniel",
  "lastName": "Chavez",
  "phone": "510-434-8920",
  "email": "d.chavez@salesforce.com",
  "shouldAutoCreateHousehold": true,
  "address": [
    {
      "street": "123 Main Street",
      "city": "Oakland",
      "state": "CA",
      "postalCode": "94610",
      "country": "US"
    }
  ],
  "accountCustomFields": [
    {
      "fieldName": "string",
      "fieldValue": "string"
    }
  ]
}
```

## Properties

| Name                          | Type                                                                    | Description                                                                                                                                                                                              | Required or Optional | Available Version |
| ----------------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `account​CustomFields`        | [Custom Field Details Input[]](connect-requests-custom-field-detail.md) | Account standard and custom fields of the donor.                                                                                                                                                         | Optional             | 60.0              |
| `address`                     | [Address Details Input[]](connect-requests-address-detail.md)           | Address details of the donor.                                                                                                                                                                            | Optional             | 60.0              |
| `donorType`                   | String                                                                  | Type of the donor. You can't use the `organizationName` when the `donorType` is set to `Individual`. Similarly, don't use `firstName` or `lastName` properties when the `donorType` is `Organizational`. | Required             | 60.0              |
| `email`                       | String                                                                  | Email address of the donor.                                                                                                                                                                              | Optional             | 60.0              |
| `firstName`                   | String                                                                  | First name of the donor.                                                                                                                                                                                 | Required             | 60.0              |
| `id`                          | String                                                                  | ID of the gift designation. This ID can also be passed as an `externalID`.                                                                                                                               | Optional             | 60.0              |
| `lastName`                    | String                                                                  | Last name of the donor.                                                                                                                                                                                  | Required             | 60.0              |
| `organization​Name`           | String                                                                  | Organization name of the donor.                                                                                                                                                                          | Required             | 60.0              |
| `phone`                       | String                                                                  | Phone number of the donor.                                                                                                                                                                               | Optional             | 60.0              |
| `should​AutoCreate​Household` | Boolean                                                                 | Indicates whether a Household Account, Party Relationship Group, and Account Contact Relationship should be created for the donor                                                                        | Optional             | 68.0              |

Example `externalID` format:



```nolang
{
  "externalId": {
    "fieldName": "<EXTERNAL_ID_FIELD_NAME>",
    "fieldValue": "<EXTERNAL_ID_FIELD_VALUE>"
  }
}
```
