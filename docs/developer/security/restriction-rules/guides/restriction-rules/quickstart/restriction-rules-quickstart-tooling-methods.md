---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68e3acc6b9ef26b66bd3c718d170c4904e442415dd3e8da41c000b5579d43c41
title: Retrieve and Update Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/quickstart/restriction-rules-quickstart-tooling-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-quickstart-tooling-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16e601ae8d268ad5abfe98518fe6c9cdc6d9995178b99c27083828c7fbae5552
products:
  - Security
---

# Retrieve and Update Information

Use the GET, PATCH, and DELETE methods to retrieve, update, and delete restriction rules.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

## Retrieve

To retrieve information about your restriction rule, use the GET method.

Example HTTP Method and URI:

`GET /services/data/v55.0/tooling/query/?q=SELECT+id,+targetEntity,+enforcementType,+recordFilter,+userCriteria+FROM+RestrictionRule`

## Update

To update the restriction rule, use the PATCH method.

We recommend that you don’t update the value of `targetEntity` after the restriction rule is created. Instead, delete the restriction rule and create another one with the correct values.

Example HTTP Method and URI:

`PATCH /services/data/v55.0/tooling/sobjects/RestrictionRule/0eYxxxxxxxxxxxx2AY`

Replace `0eYxxxxxxxxxxxx2AY` with the ID returned when creating the restriction rule.

Example Request Body:

All Metadata fields must be included, even if you aren’t updating them. Specify the `FullName` value only if you’re changing this field.

In this example, we deactivate the restriction rule by setting `active` to `false`.

```nolang
{
    "Metadata": {
        "active": false,
        "description": "Sales team can see only task records with specified record type",
        "enforcementType": "Restrict",
        "masterLabel": "Sales Team Record Type",
        "recordFilter": "recordTypeId = '011xxxxxxxxxxxx'",
        "targetEntity": "Task",
        "userCriteria": "$User.ProfileId = '00exxxxxxxxxxxx'",
        "version": 1
    }
}
```

## Delete

To delete a restriction rule, use the DELETE method.

Example HTTP Method and URI:

`DELETE /services/data/v55.0/tooling/sobjects/RestrictionRule/0eYxxxxxxxxxxxx2AY`

Replace `0eYxxxxxxxxxxxx2AY` with the ID returned when creating the restriction rule.

**note:** If you include Salesforce org IDs in your `userCriteria` or `recordCriteria` fields, you must modify these IDs before deploying to the target org if different from the org where the restriction rules were retrieved.

