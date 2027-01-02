---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12ac2298b3ad33b287d38c982852d1fc4bb116e6babf0a93ef2f9e2baaf49e09
title: Experiment Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-abnexperimentlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 058f68ddc87f0c0d14f8eb05ce2aa49ee788fe2ff2320330bfdb83c8eadfd0b0
products:
  - Data 360
---
# Experiment Log DMO

## Object Properties

**Object API Name:** `ssot__AbnExperimentLog__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AbnExperimentCohortId** has a FOREIGNKEY relationship with the [Experiment Cohort DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentcohortdmo-dmo.md) `Id` field.
- **PersonalizationPointId** has a FOREIGNKEY relationship with the [Personalization Point DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationpointdmo-dmo.md) `Id` field.
- **PersonalizationDecisionId** has a FOREIGNKEY relationship with the [Personalization Decision DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationdecisiondmo-dmo.md) `Id` field.
- **Individualid** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **AbnExperimentId** has a FOREIGNKEY relationship with the [Experiment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentdmo-dmo.md) `Id` field.


## Fields

- [AbnExperimentCohortId](#abnexperimentcohortid)
- [AbnExperimentId](#abnexperimentid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [Individualid](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AbnExperimentCohortId](#kq_abnexperimentcohortid)
- [KQ_AbnExperimentId](#kq_abnexperimentid)
- [KQ_Id](#kq_id)
- [KQ_Individualid](#kq_individualid)
- [KQ_PersonalizationDecisionId](#kq_personalizationdecisionid)
- [KQ_PersonalizationPointId](#kq_personalizationpointid)
- [PersonalizationDecisionId](#personalizationdecisionid)
- [PersonalizationId](#personalizationid)
- [PersonalizationPointId](#personalizationpointid)
- [PoolAssignmentNumber](#poolassignmentnumber)
- [RequestDatetime](#requestdatetime)
- [Requestid](#requestid)
- [TrackingKeyText](#trackingkeytext)
- [TreatmentValueText](#treatmentvaluetext)
- [UnifiedIndividualId](#unifiedindividualid)

### AbnExperimentCohortId

- **Field API Name:** `ssot__AbnExperimentCohortId__c`
- **Data Type:** TEXT
- **Description:** A reference to the Experiment Cohort that this ExperimentLog is for.

### AbnExperimentId

- **Field API Name:** `ssot__AbnExperimentId__c`
- **Data Type:** TEXT
- **Description:** A reference to the Experiment that this ExperimentLog is for.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AbnExperimentLog record. Maximum size is 15 characters.

### Individualid

- **Field API Name:** `ssot__Individualid__c`
- **Data Type:** TEXT
- **Description:** Required. A unique identifier for the individual. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AbnExperimentCohortId

- **Field API Name:** `KQ_AbnExperimentCohortId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AbnExperimentCohortId

### KQ_AbnExperimentId

- **Field API Name:** `KQ_AbnExperimentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AbnExperimentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_Individualid

- **Field API Name:** `KQ_Individualid__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Individualid

### KQ_PersonalizationDecisionId

- **Field API Name:** `KQ_PersonalizationDecisionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationDecisionId

### KQ_PersonalizationPointId

- **Field API Name:** `KQ_PersonalizationPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationPointId

### PersonalizationDecisionId

- **Field API Name:** `ssot__PersonalizationDecisionId__c`
- **Data Type:** TEXT
- **Description:** The combination of a PersonalizationPoint and a Personalizer that's  associated with the user Engagement.

### PersonalizationId

- **Field API Name:** `ssot__PersonalizationId__c`
- **Data Type:** TEXT
- **Description:** A Personalization Id uniquely identifies a personalization request for a particular personalization point and individual that's  serviced by the personalization pipeline.

### PersonalizationPointId

- **Field API Name:** `ssot__PersonalizationPointId__c`
- **Data Type:** TEXT
- **Description:** Often a specific place in the UI the user engaged with. The Personalization Point collects a number of recommenders and personalizers, along with rules for when to execute them.

### PoolAssignmentNumber

- **Field API Name:** `ssot__PoolAssignmentNumber__c`
- **Data Type:** DOUBLE
- **Description:** An experiment has 10,000 pools split across multiple cohorts based on the traffic shaping rules. When a user calls experimentation, they are assigned to a cohort and a pool within that cohort.

### RequestDatetime

- **Field API Name:** `ssot__RequestDatetime__c`
- **Data Type:** DATETIME
- **Description:** When a request for an Experiment was sent to the service.

### Requestid

- **Field API Name:** `ssot__Requestid__c`
- **Data Type:** TEXT
- **Description:** An identifier specific to a particular Experiment request.

### TrackingKeyText

- **Field API Name:** `ssot__TrackingKeyText__c`
- **Data Type:** TEXT
- **Description:** A GUID provided by the consumer that's  used to track engagement events across Personalization Services Platform API calls.

### TreatmentValueText

- **Field API Name:** `ssot__TreatmentValueText__c`
- **Data Type:** TEXT
- **Description:** Data that depends on the PersonalizationType and ExperimentSource. For a Personalizer, the field maps to the Personalizer Id; otherwise, it is a static string that's  used by the source application. For an Experiment created by the Flow Builder application, it maps to the Flow Path ID.

### UnifiedIndividualId

- **Field API Name:** `ssot__UnifiedIndividualId__c`
- **Data Type:** TEXT
- **Description:** Represents a Unified Individual.
