---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ead56c598ae8e2af1503b9416007ba2e7af1f8601b97f355b477fee997eccc85
title: Referral Form Configuration Definitions (DELETE, GET, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-referral-form-configuration-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-form-configuration-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6e5f411f1a39abb694363a0d1ae39d25a97f2b27bf19362842e145af59efe86
products:
  - Financial Services
---

# Referral Form Configuration Definitions (DELETE, GET, PATCH)

Retrieve, activate, deactivate, or delete a referral form configuration definition and its related configurations by the definition ID. This API updates only the definition's activation status and doesn't modify its steps, sections, fields, or other configuration settings.

## Resource


```nolang
/connect/referral-management/form-configuration-definitions/${definitionId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/referral-management/form-configuration-definitions/0JY0X0000000001EAA
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

67.0

## HTTP Methods

DELETE, GET, PATCH

## Path Parameter for DELETE, GET, and PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`definitionId`|String|ID of the referral form configuration definition.|Required|67.0|

## Response Body for DELETE

[Referral Form Configuration Definition Delete](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-management-delete-representation.md)

## Response Body for GET

[Referral Form Configuration Definition Detail](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-form-cnfg-definition-detail.md)

## Request Body for PATCH


[Referral Form Definition Status Update Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-referral-form-definition-status-update-input.md)

## Response Body for PATCH

[Referral Form Definition Status Update](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-form-definition-status-update.md)

