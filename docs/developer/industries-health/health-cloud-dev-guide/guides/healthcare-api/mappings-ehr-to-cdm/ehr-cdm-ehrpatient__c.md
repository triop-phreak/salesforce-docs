---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49f8fcb2ab3658f8b4355df295101cd4538dd314b77cd4bd1f9fbd2b01195fc5
title: EhrPatient__c to Person Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrpatient__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrpatient__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a45d0b684f60af62caad9940e6d32ef9de831c81ec1325b6ecbc10ebc7d7b5db
products:
  - Health
---

# EhrPatient__c to Person Account

Fields in EhrPatient__c map to Account and Contact in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`Account​​__c`|The person account that represents the patient in Lightning Platform.|Not required|In the clinical data model, patient records are the same person account records that represent them.|
|`Address​{1-5}​City​​__c`|The city in an address for the patient.|`Contact​Point​Address`|The address information for a patient is represented as `Contact​Point​Address` records that reference the patient record using their `Contact​Point​Address​.ParentId` field​. The EHR data model could store only five address values, while the Clinical data model supports a much higher number.|
|`Address​{1-5}​Country​​__c`|The country in an address for the patient.|`Contact​Point​Address`|The address information for a patient is represented as `Contact​Point​Address` records that reference the patient record using their `Contact​Point​Address​.ParentId` field​. The EHR data model could store only five address values, while the Clinical data model supports a much higher number.|
|`Address​{1-5}​EndDate​​__c`|The last date when an address for the patient is valid.|`Contact​Point​Address`|The address information for a patient is represented as `Contact​Point​Address` records that reference the patient record using their `Contact​Point​Address​.ParentId` field​. The EHR data model could store only five address values, while the Clinical data model supports a much higher number.|
|`Address​{1-5}​Line1​​__c`|The first line of a street address for the patient.|`Contact​Point​Address`|The address information for a patient is represented as `Contact​Point​Address` records that reference the patient record using their `Contact​Point​Address​.ParentId` field​. The EHR data model could store only five address values, while the Clinical data model supports a much higher number.|
|`Address​{1-5}​Line2​​__c`|The second line of a street address for the patient.|`Contact​Point​Address`|The address information for a patient is represented as `Contact​Point​Address` records that reference the patient record using their `Contact​Point​Address​.ParentId` field​. The EHR data model could store only five address values, while the Clinical data model supports a much higher number.|
|`Address​{1-5}​Postal​Code​​__c`|The postal code of an address for the patient.|`Contact​Point​Address`|The address information for a patient is represented as `Contact​Point​Address` records that reference the patient record using their `Contact​Point​Address​.ParentId` field​. The EHR data model could store only five address values, while the Clinical data model supports a much higher number.|
|`Address​{1-5}​Start​Date​​__c`|The first date when an address for the patient is valid.|`Contact​Point​Address`|The address information for a patient is represented as `Contact​Point​Address` records that reference the patient record using their `Contact​Point​Address​.ParentId` field​. The EHR data model could store only five address values, while the Clinical data model supports a much higher number.|
|`Address​{1-5}​State​​__c`|The state in an address for the patient.|`Contact​Point​Address`|The address information for a patient is represented as `Contact​Point​Address` records that reference the patient record using their `Contact​Point​Address​.ParentId` field​. The EHR data model could store only five address values, while the Clinical data model supports a much higher number.|
|`Address​{1-5}​Text​​__c`|A complete address for the patient.|`Contact​Point​Address`|The address information for a patient is represented as `Contact​Point​Address` records that reference the patient record using their `Contact​Point​Address​.ParentId` field​. The EHR data model could store only five address values, while the Clinical data model supports a much higher number.|
|`Address​{1-5}​Use​​__c`|Details such as home or office related to an address for the patient.|`Contact​Point​Address`|The address information for a patient is represented as `Contact​Point​Address` records that reference the patient record using their `Contact​Point​Address​.ParentId` field​. The EHR data model could store only five address values, while the Clinical data model supports a much higher number.|
|`Birth​Date​​__c`|The patient’s birth date.|`Contact​.Birthdate`|N/A|
|`Communication​{1-5}​Code​​__c`|The system-defined code that represents a language that can be used to communicate with the patient about his or her health.|`Person​Language`|The language information for a patient is represented as `Person​Language` records that reference the patient record using their `Person​Language​.IndividualId` field​. The EHR data model could store only five languages spoken by a patient, while the Clinical data model supports a much higher number.|
|`Communication​{1-5}​Label​​__c`|The human-readable label that represents a language that can be used to communicate with the patient about his or her health.|`Person​Language`|The language information for a patient is represented as `Person​Language` records that reference the patient record using their `Person​Language​.IndividualId` field​. The EHR data model could store only five languages spoken by a patient, while the Clinical data model supports a much higher number.|
|`Communication​{1-5}​System​​__c`|The system that defines a language that can be used to communicate with the patient about his or her health.|`Person​Language`|The language information for a patient is represented as `Person​Language` records that reference the patient record using their `Person​Language​.IndividualId` field​. The EHR data model could store only five languages spoken by a patient, while the Clinical data model supports a much higher number.|
|`Deceased​​__c`|Whether the patient is deceased (`true`) or not (`false`). The default checkbox value is deselected.|Not supported|N/A|
|`Gender​Code​​__c`|The system-defined code that represents the gender that the patient is considered to have for administration and record-keeping purposes.|`Contact​.Gender`|This code value is implemented as a picklist in the Clinical data model.|
|`Gender​Label​​__c`|The human-readable label that represents the gender that the patient is considered to have for administration and record-keeping purposes.|`Contact​.Gender`|This code value is implemented as a picklist in the Clinical data model.|
|`Gender​System​​__c`|The system that defines the gender that the patient is considered to have for administration and record-keeping purposes.|`Contact​.Gender`|This code value is implemented as a picklist in the Clinical data model.|
|`Given​Name​{1-5}​​​__c`|The patient’s given name. (Lisa Marie is the given name of Lisa Marie Smith.)|`Person​Name`|The name information for a patient is represented as `Person​Name` records that reference the patient record using their `Person​Name​.Parent​RecordId` field​.|
|`Family​Name​{1-3}​​​__c`|The patient’s family name (Smith in Carol Smith Rodgers Andrews).|`Person​Name`|The name information for a patient is represented as `Person​Name` records that reference the patient record using their `Person​Name​.Parent​RecordId` field​.|
|`Name​​__c`|The long text description of a name associated with the patient.|`Person​Name`|The name information for a patient is represented as `Person​Name` records that reference the patient record using their `Person​Name​.Parent​RecordId` field​.|
|`Prefix​Name​{1-3}​​​__c`|The first prefix in the patient’s name.|`Person​Name`|The name information for a patient is represented as `Person​Name` records that reference the patient record using their `Person​Name​.Parent​RecordId` field​.|
|`Suffix​Name​{1-3}​​​__c`|The first suffix in the patient’s name.|`Person​Name`|The name information for a patient is represented as `Person​Name` records that reference the patient record using their `Person​Name​.Parent​RecordId` field​.|
|`Integration​IsActive​​__c`|Whether integration is active (`true`) or not (`false`). The default checkbox value is selected.|not supported|N/A|
|`Is​Restricted​​__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|not supported|N/A|
|`IsVisible​OnPatient​Card​​__c`|Indicates whether or not this field appears on the patient card.|not supported|N/A|
|`Marital​Status​Code​​__c`|The system-defined code that represents the patient’s most recent civil marital status.|`Contact​.Marital​Status`|This code value is implemented as a picklist in the Clinical data model.|
|`Marital​Status​Label​​__c`|The human-readable label that represents the patient’s most recent civil marital status.|`Contact​.Marital​Status`|This code value is implemented as a picklist in the Clinical data model.|
|`Marital​Status​System​​__c`|The system that defines the patient’s most recent civil marital status.|`Contact​.Marital​Status`|This code value is implemented as a picklist in the Clinical data model.|
|`Medical​Record​Number​​__c`|The medical record number used to identify a patient.|`Account​.Medical​Record​Number​​__c`|N/A|
|`Multiple​Birth​​__c`|Whether the patient is part of a multiple birth (`true`) or not (`false`). The default checkbox value is deselected.|Not supported|You can still indicate the occurrence of a multiple birth by assigning an appropriate sequence number in the `Contact​.Sequence​In​Multiple​Birth` field.|
|`Name`|The EHR patient ID. Limit: 255 characters.|`Identifier`|The identifier information for a patient is represented as `Identifier` records that reference the patient’s account record using their `Identifier​.Parent​RecordId` field​.|
|`Organization​255​​__c`|The organization on behalf of which the patient contact is acting, for which the patient contact is working, or that’s the custodian of the patient record. Limit: 255 characters.|`Account​Contact​Relation​.AccountId`|Use the `Account​Contact​Relation` junction object to connect the patient’s person account record to their organization’s business account record.|
|`Organization​​__c`|The long text description of the organization on behalf of which the patient contact is acting, for which the patient contact is working, or that’s the custodian of the patient record.|`Account​Contact​Relation​.AccountId`|Use the `Account​Contact​Relation` junction object to connect the patient’s person account record to their organization’s business account record.|
|`Photo​Url​​__c`|The URL for a photo of the patient.|Not supported|N/A|
|`Source​System​​__c`|The external system of record.|`​Account​.​Source​System`|N/A|
|`Source​System​Id__c`|The ID of the record in the source system.|`​Account​.​Source​System​Identifier`|N/A|
|`Source​System​Modified​​__c`|The date and time when the record was last modified in the source system.|`​Account​.​Source​System​Modified`|N/A|
|`Telecom​{1-5}​Period​EndDate​​__c`|The last date when a contact detail (for example, a phone number or email address) can be used to contact the patient.|`Contact​Point​Phone`|The telecom information for a patient is represented as `Contact​Point​Phone` records that reference the patient record using their `Contact​Point​Phone​.ParentId` field​.|
|`Telecom​{1-5}​PeriodStart​Date​​__c`|The first date when a contact detail (for example, a phone number or email address) can be used to contact the patient.|`Contact​Point​Phone`|The telecom information for a patient is represented as `Contact​Point​Phone` records that reference the patient record using their `Contact​Point​Phone​.ParentId` field​.|
|`Telecom​{1-5}​System​​__c`|The system that defines a contact detail that can be used to contact the patient, such as fax or phone.|`Contact​Point​Phone`|The telecom information for a patient is represented as `Contact​Point​Phone` records that reference the patient record using their `Contact​Point​Phone​.ParentId` field​.|
|`Telecom​{1-5}​Use​​__c`|Details such as home, office, or mobile related to the patient’s contact information.|`Contact​Point​Phone`|The telecom information for a patient is represented as `Contact​Point​Phone` records that reference the patient record using their `Contact​Point​Phone​.ParentId` field​.|
|`Telecom​{1-5}​Value​​__c`|The content details, such as the phone number, that can be used to contact the patient.|`Contact​Point​Phone`|The telecom information for a patient is represented as `Contact​Point​Phone` records that reference the patient record using their `Contact​Point​Phone​.ParentId` field​.|

