---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14bf16ea05b707b1087269da9e00ff5c06e91b4e98306983c52c008d80ca764c
title: New Objects in Process Compliance Navigator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_process_compliance_navigator_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_process_compliance_navigator_objects.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec5aa9cb961a01f1b66cdaa8c9e57232bc5525bf5d6aa12b631e172468c723a4
description: Do more with these new and updated Process Compliance Navigator objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Objects in Process Compliance Navigator

Do more with these new and updated Process Compliance Navigator objects.

**Represent the association between an Asset and a Regulation Clause Version**

Use the new AssetRegClauseVersion object.

**Represent the association between an Asset and a Compliance Policy Clause Version**

Use the new AssetCmplPolicyClVer object.

**Represent the association between an Asset and a Compliance Control Version**

Use the new AssetCmplControlVersion object.

**Represent the Compliant Data Sharing participant user or group with whom a business operations process is shared**

Use the new BusOperProcParticipant object.

**Represent the Compliant Data Sharing participant user or group with whom a compliance control is shared**

Use the new CmplControlParticipant object.

**Represent the Compliant Data Sharing participant user or group with whom a compliance policy is shared**

Use the new CmplPolicyParticipant object.

**Represent the Compliant Data Sharing participant user or group with whom a validation procedure is shared**

Use the new CmplVldProcdParticipant object.

**Represent the Compliant Data Sharing participant user or group with whom a regulation is shared**

Use the new RegulationParticipant object.

**Represent the association between a Compliance Control Version and Compliance Control Test**

Use the new CmplControlVersionTest object.

**Represents a test designed to validate compliance with regulatory requirements**

Use the new ComplianceTest object.

**Represents the details captured during the execution of a compliance control test**

Use the new CmplCtrlVerTestExecution object.

**Indicate whether the record was generated using AI**

Use the new IsAiGenerated field on the BusOperProcRegClVer, RegClCmplControlVer, and RegClCmplPlcyClVer objects.

#### See Also

- [_Salesforce Help_: Process Compliance Navigator: Process Compliance Navigator Standard Objects (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_compliance_suite_standard_objects.htm)