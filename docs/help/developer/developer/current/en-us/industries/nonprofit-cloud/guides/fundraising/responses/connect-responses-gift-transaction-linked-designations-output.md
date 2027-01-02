---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f99da8be6284fd9fc65784ef41df41e62fcf0ef137fc9ddc8c5a3f7eef163bbf
title: Gift Transaction Linked Designations Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-gift-transaction-linked-designations-output.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-gift-transaction-linked-designations-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a1c16a388e53968f071f71e919ee4e11f6b9af2dde21679069e939686963479
products:
  - Nonprofit
---

# Gift Transaction Linked Designations Output

Output representation of a list of gift designations.

## JSON Example



```nolang
{
   "transactionLinkedDesignations":[
      {
         "amount":100,
         "designationId":"6gdRM000000000LYAQ",
         "percent":100
      },
      {
         "amount":100,
         "designationId":"6gcxx000004WhULAA0",
         "percent":50
      }
   ]
}
```

## Properties

| Property Name                   | Type                                                                                    | Description           | Filter Group and Version | Available Version |
| ------------------------------- | --------------------------------------------------------------------------------------- | --------------------- | ------------------------ | ----------------- |
| `transactionLinkedDesignations` | [Gift Designation Record Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-gift-designation-record-output.md)[] | List of designations. | Small, 59.0              | 59.0              |
