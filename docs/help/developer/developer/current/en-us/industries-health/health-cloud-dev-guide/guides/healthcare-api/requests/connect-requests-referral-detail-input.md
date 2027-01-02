---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad0bc6c7cbe44cd91adf59764f17846240f0a29ae51b9801c970662b80a9c819
title: Referral Detail Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-referral-detail-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-referral-detail-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ba8c0c001af25739c50f8ce4cd9cd4cce3eeff533239e62be4f2c661d22de13
products:
  - Health
---

# Referral Detail Input

Input representation of the request to create patient referral details.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`detailCodeId`|String|ID of Code Set, or Code Set Bundle that adds information to a clinical service request record.|Optional|59.0|
|`detailRecordId`|String|ID of the detail record.|Optional|59.0|
|`detailRecordType`|String|Type of the detail record. <br/>The supported values are:<br/><ul><li>`Care Observation`</li><li>`Care Plan`</li><li>`Care Registered Device`</li><li>`Care Specialty`</li><li>`Clinical Service Request`</li><li>`Diagnostic Summary`</li><li>`Health Condition`</li><li>`Healthcare Facility`</li><li>`Medication Request`</li><li>`Member Plan`</li><li>`Work Type`</li></ul>|Optional|59.0|
|`detailType`|String|Type of the object that stores patient details. <br/>The supported values are the `ClinicalServiceRequestDetail.detailType` enum values.|Required|59.0|
|`fields`|Map\<String, Object>|Map of API names and values of detail fields.|Optional|59.0|

