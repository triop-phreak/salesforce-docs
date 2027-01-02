---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d0ef6a58c1d50e3c5612c570f5a86a1d0b01dcf69c9bdaa8cea65164b4040a2
title: AssessmentTaskDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/object_mapping_assessmenttaskdefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_assessmenttaskdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 222a48f54c35d4e5021745b8f53342737787d4d061bab04572fb46cb6b111ba2
products:
  - Consumer Goods
---

# AssessmentTaskDefinition



|Managed Package Object|Managed Package Field|Field Name|Field Developer Name|
|---|---|---|---|
|`Tour Check`|`Check_Type__c`|Task Type|`TaskType`|
|`Job_Definition_List__c`|`Active__c`|Active|`IsActive`|
|`Job_Definition_List__c`|`Description__c`|Description|`Description`|
|`Job_Definition_List__c`|`Job_Definition_List_Template__c`|Asessment Task Definition Template|`AsmtTskDefTmpl`|
|`Job_Definition_List__c`|`Promotion__c`|Promotion|`Promotion`|
|`Job_Definition_List__c`|`Standard_Jobs__c`|Standard Task|`IsStandardTask`|
|`Job_Definition_List__c`|`Valid_From__c`|Valid From|`ValidFrom`|
|`Job_Definition_List__c`|`Valid_Thru__c`|Valid To|`ValidTo`|
|`Job_Definition_List__c`|`Visit_Template__c`|Visit Specification|`VisitSpec`|
|`Job_Definition_List__c`|`Consider_Account__c`|Include Specified Accounts|`ShouldIncludeSpecAcct`|
|`Job_Definition_List__c`|`Consider_Products__c`|Include Planned Products|`ShouldIncludePlnPrdct`|
|`Job_Definition_List__c`|`Consider_History__c`|Include Historical Products|`ShouldIncludeHistPrdct`|
|`Job_Definition_List__c`|`Consider_Listing__c`|Include Assortments|`ShouldIncludeAssortments`|
|`Asset`| |Task Type|`TaskType`|
|`Asset_Template__c`|`Blind_Mode__c`|Concealed Mode|`IsConcealedMode`|
|`Asset_Template__c`|`Scanning_Required__c`|Barcode Scanning Required|`IsBrcdScanRequired`|
|`Tour Check,Job_Definition_List__c`|`Sales_Org__c`|Internal Organization Unit|`InternalOrganizationUnit`|
|`Job_Definition_List__c`|`Activity_Score__c`|Maximum Activity Score|`MaximumActivityScore`|
|`Job_Definition_List__c`|`Threshold_Fulfilled__c`|Fulfilled Threshold Percent|`FulfilledThresholdPercent`|
|`Job_Definition_List__c`|`Consider_Score__c`|Score Relevant|`IsScoreRelevant`|
|`Job_Definition_List__c`|`Threshold_Partially_Fulfilled__c`|Partial Fulfilled Threshold Percent|`PartialFulfilledThldPercent`|
| |`User_Roles__c`|User Roles|`UserRoles`|
| | |Referenced Approval Status|`ReferencedApprovalStatus`|
|`Job_Definition_List__c`|`Default_Management_Type__c`|Business Function|`BusinessFunction`|
|`Job_Definition_List__c`|`User_Policy__c`|User Selection Type|`UserSelectionType`|
| |`Display_In_Cockpit__c`|Display In|`DisplayIn`|
| |`Approval_State__c`|Approval Status|`ApprovalStatus`|

**Deprecated Fields**

|Managed Package Object|Managed Package Field|
|---|---|
|`Job_Definition_List__c`|`Visit_Template_Description__c`|
|`Job_Definition_List__c`|`Restrict_Org_Unit__c`|
|`Job_Definition_List__c`|`Mark_for_Deletion__c`|
|`Job_Definition_List__c`|`Activity_Question_Score__c`|
|`Job_Definition_List__c`|`Field_Sales_Activity__c`|
|`Job_Definition_List__c`|`Visit_Template_Description__c`|
|`Job_Definition_List__c`|`Approval_State__c`|
|`Job_Definition_List__c`|`Activity_Question_Score__c`|
|`Job_Definition_List__c`|`Mark_for_Deletion__c`|
|`Job_Definition_List__c`|`Restrict_Org_Unit__c`|
|`Job_Definition_List__c`|`Description_Language_2__c`|
|`Job_Definition_List__c`|`Description_Language_3__c`|
|`Job_Definition_List__c`|`Description_Language_4__c`|
|`Job_Definition_List__c`|`Description_Language_1__c`|
|`Job_Definition_List__c`|`Field_Sales_Activity__c`|
