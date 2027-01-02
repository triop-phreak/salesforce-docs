---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88763d5c61f09620f3038b1d21de36909585176437ba59fb7c8075fdfb582d8f
title: Individual Enrollment and Policy Adjustment (POST, PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-individual-enrollment.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-individual-enrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ec3a48918aba4e0df204e9e1a3a85fafc25860ac6bc9a9673953362de551d85
products:
  - Insurance
---

# Individual Enrollment and Policy Adjustment (POST, PUT)

Enroll a group census member along with their dependents in the specified group insurance plan and coverages, creating the necessary policy records (POST). Apply mid-term adjustment to manage new hires, terminations or benefits changes due to life events, such as birth, marriage, and promotions (PUT). For both the operations, use the standard flow that manages person account and contact creation, optional pricing, and policy creation or adjustment, or provide a custom flow based on your business needs.

## Resource

`{memberId}` is a placeholder.


```nolang
/connect/insurance/group-census-members/{memberId}/policies
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/group-census-members/0r6RM0000000h1pYAA/policies
```

## Available Version

POST—65.0PUT—68.0

## HTTP Methods

POST, PUT

## Path Parameter for POST and PUT

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`memberId`|String|ID of the group census member.|Required|65.0|

## Request Body for POST


[Individual Enrollment Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-individual-enrollment-input.md)

## Response Body for POST

[Individual Enrollment Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-individual-enrollment-output.md)

## Request Body for PUT


[Individual Mid-Term Adjustment Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-individual-mta-input.md)

## Response Body for PUT

[Individual Mid-Term Adjustment Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-individual-mta-output.md)

