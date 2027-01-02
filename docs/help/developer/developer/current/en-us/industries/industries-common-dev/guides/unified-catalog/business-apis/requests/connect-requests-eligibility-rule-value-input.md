---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bae95b462588f511e777caefa156a3107b3088b2ddeb2e1fe211a1512754144d
title: Eligibility Rule Value Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/requests/connect-requests-eligibility-rule-value-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-eligibility-rule-value-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6199eeca169ee634f5c495a1f36bb258c3b7b632be2d2ee257e24b3dda9f02f
products:
  - Industry Solutions
---

# Eligibility Rule Value Input

Input Representation for Rule Values

## JSON Example



```nolang
[
    {
      "fieldName": "Country",
      "fieldValue": "USA",
      "operator": "Equals",
      "domainEntity": "Account",
      "domainEntityId": "xyz"
    },
    {
      "fieldName": "ProductId",
      "fieldValue": "123",
      "operator": "Equals",
      "domainEntity": "Account",
      "domainEntityId": "xyz"
    },
    {
      "fieldName": "ParentProductId",
      "fieldValue": "123",
      "operator": "Equals",
      "domainEntity": "Account",
      "domainEntityId": "xyz"
    }
  ]
```

## Properties

| Name              | Type   | Description                                                                    | Required or Optional | Available Version |
| ----------------- | ------ | ------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `domainEntity`    | String | Entity domain field is mapped to.                                              | Required             | 66.0              |
| `domain​EntityId` | String | The unique identifier of the entity record domain field is mapped to.          | Required             | 66.0              |
| `fieldName`       | String | Name of the field in the source object.                                        | Required             | 66.0              |
| `fieldValue`      | String | Value of the field.                                                            | Required             | 66.0              |
| `operator`        | String | The operator applied to an associated decision table field to filter the data. | Required             | 66.0              |
