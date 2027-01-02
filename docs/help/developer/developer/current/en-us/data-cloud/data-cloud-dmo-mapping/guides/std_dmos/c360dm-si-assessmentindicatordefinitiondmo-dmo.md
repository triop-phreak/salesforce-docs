---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 015a060c00996370fe35154b9aaf5eae9c91201167eb9cb9e2ed00e2ba0effc3
title: Assessment Indicator Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentindicatordefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentindicatordefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a89397bff1d0bfe30e32d2ece50d56662f0c3c3b1a0987078900ef85844f741d
products:
  - Data 360
---
# Assessment Indicator Definition DMO

## Object Properties

**Object API Name:** `ssot__AssessmentIndicatorDefinition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ActivationStatus](#activationstatus)
- [BusinessUnitId](#businessunitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [HasProductReference](#hasproductreference)
- [Id](#id)
- [IndicatorDataType](#indicatordatatype)
- [IndicatorDataTypeName](#indicatordatatypename)
- [InternalOrganizationId](#internalorganizationid)
- [IsCompetitorRelevant](#iscompetitorrelevant)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PrimarySurveyPolicy](#primarysurveypolicy)
- [QuestionContextType](#questioncontexttype)
- [QuestionDescription](#questiondescription)
- [SurveyCategory](#surveycategory)
- [TargetValue](#targetvalue)

### ActivationStatus

- **Field API Name:** `ssot__ActivationStatus__c`
- **Data Type:** TEXT
- **Description:** Identifies the Activation Status, represents the state of the template whether it is available for use or inactive. Sample Values: Active, Inactive.

### BusinessUnitId

- **Field API Name:** `ssot__BusinessUnitId__c`
- **Data Type:** TEXT
- **Description:** The logical Internal Organization to which assessment task indicator definition record belongs.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the assessment indicator definition.

### HasProductReference

- **Field API Name:** `ssot__HasProductReference__c`
- **Data Type:** BOOLEAN
- **Description:** It highlights if the given question is used to capture product related information at store.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssessmentIndicatorDefinition record. Maximum size is 15 characters.

### IndicatorDataType

- **Field API Name:** `ssot__IndicatorDataType__c`
- **Data Type:** TEXT
- **Description:** Represent the data type of data the assessment Indicator definition can hold.

### IndicatorDataTypeName

- **Field API Name:** `ssot__IndicatorDataTypeName__c`
- **Data Type:** TEXT
- **Description:** Name of the Data Type associated with a question.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCompetitorRelevant

- **Field API Name:** `ssot__IsCompetitorRelevant__c`
- **Data Type:** BOOLEAN
- **Description:** It highlights if the given question is used to capture competitor situation at store.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the assessment indicator definition that indicates the parameter to audit.

### PrimarySurveyPolicy

- **Field API Name:** `ssot__PrimarySurveyPolicy__c`
- **Data Type:** TEXT
- **Description:** Identifies the primary survey policy, this highlights if the given question is used to capture which aspect of product situation at store like Facings, Price Survey. Sample Values:Facings, PriceSurvey, Distribution.

### QuestionContextType

- **Field API Name:** `ssot__QuestionContextType__c`
- **Data Type:** TEXT
- **Description:** Identifies the Question Context Type, The context type for a given question, indicating whether it is used to capture information related to a Store or a Point Of Sale (POS). Sample Values: POS, Store.

### QuestionDescription

- **Field API Name:** `ssot__QuestionDescription__c`
- **Data Type:** TEXT
- **Description:** Description of question.

### SurveyCategory

- **Field API Name:** `ssot__SurveyCategory__c`
- **Data Type:** TEXT
- **Description:** Identifies the Survey Type, used by mobility to store survey values. Sample Values:Facings, Price, Distribution, POS Facings, POS Price, POS Distribution.

### TargetValue

- **Field API Name:** `ssot__TargetValue__c`
- **Data Type:** TEXT
- **Description:** Identifies the Target Value, represents the target value column of primary surveys (configured via Primary_Survey_Policy). Sample Values: 0—None, 1—Facing, 2—PriceSurvey, 3—Distribution.
