---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 459623972cec5f00020ca8d10edf168a4d0033d164967a84636b3d8412b10fec
title: Field Mapping for ProgramPatientSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-programpatientsummary.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-programpatientsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ba024629a52eda5f10009c56f8647c5016eda9969d7a558b87dc48660f4422b
products:
  - Health
---

# Field Mapping for ProgramPatientSummary

Fields in the ProgramPatientSummary object on the Health Cloud managed package map to the fields in the HealthScore and CareProgramEnrollee objects in the platform. When you plan to migrate data from the ProgramPatientSummary object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|Account__c|Lookup(Account)|HealthScore.Subject|Master-Detail(Account,Contact,Lead)|
|Age__c|Number(3, 0)|HealthScore.Age|Number(9, 0)|
|AgeBand__c|Formula (Text)|HealthScore.AgeBand|Picklist|
|Conditions__c|Long Text Area(131072)|HealthScore.ConditionCategoryList|Text Area(255)|
|DisabilityStatus__c|Checkbox|HealthScore.IsSubjectDisabled|Checkbox|
|EffectiveDate__c|Date|N/A|N/A|
|EnrollmentType__c|Picklist|N/A|N/A|
|Gender__c|Picklist|HealthScore.Gender|Picklist|
|HCCCodes__c|Text(255)|HealthScore.HierCondCategoryCodeList|Text Area(255)|
|Institution__c|Checkbox|HealthScore.IsSubjectInstitutionalized|Checkbox|
|LowIncome__c|Checkbox|N/A|N/A|
|Month__c|Text(2)|HealthScore.CurrentScoreDate|Date/Time|
|MostRecent__c|Checkbox|N/A|N/A|
|NewPatient__c|Checkbox|CareProgramEnrollee.EnrolleeType|Picklist|
|NumberOfConditions__c|Text(3)|HealthScore.ConditionCategoryCount|Number(9, 0)|
|ProgramPatientAffiliation__c|Lookup(Program Patient Affiliation)|HealthScore.CareProgramEnrolleeId|Lookup(Care Program Enrollee)|
|RiskScore__c|Number(5, 3)|HealthScore.CurrentScore|Number(6, 4)|
|Stage__c|Picklist|N/A|N/A|
|TimeSpent__c|Number(4, 0)|N/A|N/A|
|Unique__c|Formula (Text)|N/A|N/A|
|Year__c|Text(4)|HealthScore.AssessmentYear|Number(9, 0)|

