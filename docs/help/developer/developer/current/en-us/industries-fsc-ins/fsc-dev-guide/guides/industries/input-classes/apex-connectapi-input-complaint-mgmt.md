---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d97bd4cd8dfa768a58297bfaac9f1631acc4d02fc6c6e72e532d43b041551bfb
title: ConnectApi.ComplaintMgmtRequestInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/industries/input-classes/apex-connectapi-input-complaint-mgmt.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-complaint-mgmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c82cc550ab6e625a4d9e3525bb1518f278283f62f32e0b611b53a2c95f2701ec
products:
  - Financial Services
---

# ConnectApi.ComplaintMgmtRequestInputRepresentation

Input representation of the request to create a public complaint.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`assessmentId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Pre-complaint assessment ID.<br/>Pre-complaint assessment contains a set of questions for the customer before creating a complaint. It helps to better understand the customer issue.|Optional|58.0|
|`caseInfo`|[`ConnectApi.CaseInfoWrapper`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-case-info-wrappe.md)|Details of the case to be created to address the complaint.<br/>A case is created by default when you raise a complaint. Use this field to add more details to the case.|Optional|58.0|
|`caseParticipantInfo`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[`ConnectApi.CaseParticipantInfoWrapper`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-case-participant-info-wrappe.md)>|Details of the case participant raising the complaint. <br/>A case participant can be a customer or a customer representative.|Required|58.0|
|`complaintInfo`|[`ConnectApi.ComplaintInfoWrapper`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-complaint-info-wrappe.md)|Details of the complaint to be raised.|Required|58.0|
|`documentInfo`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[`ConnectApi.DocumentInfoAttributesWrapper`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-document-info-attributes-wrappe.md)>|Details of the documents supporting the complaint.|Optional|58.0|
|`shouldInclInRegulatoryRpt`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)|Indicates whether to include the complaint in regulatory reports (`true`) or not (`false`). The default value is `false`.|Optional|58.0|

