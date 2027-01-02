---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 568d84cc34dc652af6fd78b56381b0319dc9b6662b3d9ec99cdd2f69dbc2d167
title: EhrEncounter__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrencounter__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrencounter__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4dd0de93b461ca39d5b726728daf02f8f0f24e73f49c50e7e67c51423dd14a99
products:
  - Health
---

# EhrEncounter__c

Represents an interaction between a patient and one or more healthcare providers for the purpose of providing the patient with healthcare services or assessing a patient’s health status.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

This packaged object has a standard object counterpart in the Clinical Data Model. We recommend using the standard object because it’s more closely aligned with FHIR v4.0.

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The person account that represents the patient in Lightning Platform.

### Class__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The classification of the encounter. Examples include inpatient, outpatient, ambulatory, and emergency.

### Encounter__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the interaction during which services are provided to the patient. Lookup to EhrEncounter__c.

### HospitalizeAdmitSourceCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the source from which the patient was admitted. Examples of sources include physician referral and transfer.

### HospitalAdmitSourceLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the source from which the patient was admitted. Examples of sources include physician referral and transfer.

### HospitalizeAdmitSourceSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the source from which the patient was admitted. Examples of sources include physician referral and transfer.

### HospitalizeDestination__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location to which the patient is discharged.

### HospitalizeDietCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents diet preferences that the patient reports.

### HospitalizeDietLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents diet preferences that the patient reports. Diet preferences include medical, cultural, and ethical food preferences to help with catering requirements.

### HospitalizeDietSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines diet preferences that the patient reports. Diet preferences include medical, cultural, and ethical food preferences to help with catering requirements.

### HospitalizeDischargeDiagnosis__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A long text description of the final diagnosis that a patient receives before release from the hospital after all testing, surgery, and workup are completed.

### HospitalizeDischargeDispositionCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the category or kind of patient location after discharge.

### HospitalizeDischargeDispositionLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the category or kind of patient location after discharge.

### HospitalizeDischargeDispositionSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the category or kind of patient location after discharge.

### HospitalizeOrigin__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The location from which the patient came before admission.

### HospitalizePeriodEnd__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last day when the specified participant was present during the encounter. Periods can overlap or be subsets of the overall encounters period.

### HospitalizePeriodStart__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first day when the specified participant was present during the encounter. Periods can overlap or be subsets of the overall encounters period.

### HospitalizePreAdmissionId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An identifier for hospitalization pre-admission.

### HospitalizeReadmission__c

-   **Type**: boolean
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Whether this hospitalization is a readmission (`true`) or not (`false`). The default checkbox value is deselected.

### HospitalizeSpecialArrangementCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents special arrangements such as a wheelchair, translator, or stretcher.

### HospitalizeSpecialArrangementLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents special arrangements such as a wheelchair, translator, or stretcher.

### HospitalizeSpecialArrangementSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines special arrangements such as a wheelchair, translator, or stretcher.

### HospitalizeSpecialCourtesyCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents a special courtesy such as a courtesy that’s extended to a board member or VIP.

### HospitalizeSpecialCourtesyLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents a special courtesy such as a courtesy that’s extended to a board member or VIP.

### HospitalizeSpecialCourtesySystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines a special courtesy such as a courtesy that’s extended to a board member or VIP.

### HospitalizationOrigin__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The location from which the patient came before admission.

### HospitalizationPreAdmissionId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An identifier for hospitalization pre-admission.

### Indication__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason that the encounter occurs, as specified by using information from another resource. For admissions, this is the admission diagnosis. Typically the indication is a condition or a procedure.

### IsRestricted__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether or not this field has restricted visibility based on sharing rules.

### IsVisibleOnPatientCard__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group
-   **Description**: Indicates whether or not this field appears on the patient card.

### LastActivityDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Whichever of the following is the most recent:

    -   Due date of the most recent event logged against the record.
    -   Due date of the most recently closed task associated with the record.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The time stamp that indicates when the current user last viewed a related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### LengthUnit__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A unit of measurement of time that the encounter lasted, excluding the time during leaves of absence.

### LengthValue__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The length of time that the encounter lasted, excluding the time during leaves of absence.

### Location1City__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The city where a patient encounter occurs.

### Location1Country__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country where a patient encounter occurs.

### Location1Description__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the location where a patient encounter occurs.

### Location1EndDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date when this location is valid as a patient encounter location.

### Location1Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: An external identifier for the location where a patient encounter occurs.

### Location1Line1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The first line in the address of the location where a patient encounter occurs.

### Location1Line2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The second line in the address of the location where a patient encounter occurs.

### Location1Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the location where a patient encounter occurs.

### Location1PostalCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The postal code in the address of the location where a patient encounter occurs.

### Location1StartDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date when the location is valid as the location where a patient encounter occurs.

### Location1State__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The state in the address of the location where a patient encounter occurs.

### Location1TelecomPeriodEnd__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date when a contact detail is valid for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location1TelecomPeriodStart__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date when a contact detail is valid for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location1TelecomSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines a contact detail for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location1TelecomUse__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details such as home, office, or mobile related to contact information for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location1TelecomValue__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact detail such as a phone number for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location1Text__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The complete address of the location where a patient encounter occurs.

### Location1TypeCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the type of location where the patient encounter occurs.

### Location1TypeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the type of location where the patient encounter occurs.

### Location1TypeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the type of location where the patient encounter occurs.

### Location1Type__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of location where the patient encounter occurs.

### Location1Use__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details such as home or office related to a location where a patient encounter occurs.

### Location2City__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The city where a patient encounter occurs.

### Location2Country__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country where a patient encounter occurs.

### Location2Description__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the location where a patient encounter occurs.

### Location2EndDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date when this location is valid as a patient encounter location.

### Location2Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: An external identifier for the location where a patient encounter occurs.

### Location2Line1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The first line in the address of the location where a patient encounter occurs.

### Location2Line2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The second line in the address of the location where a patient encounter occurs.

### Location2Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the location where a patient encounter occurs.

### Location2PostalCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The postal code in the address of the location where a patient encounter occurs.

### Location2StartDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date when the location is valid as the location where a patient encounter occurs.

### Location2State__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The state in the address of the location where a patient encounter occurs.

### Location2TelecomPeriodEnd__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date when a contact detail is valid for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location2TelecomPeriodStart__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date when a contact detail is valid for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location2TelecomSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines a contact detail for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location2TelecomUse__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details such as home, office, or mobile related to contact information for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location2TelecomValue__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact detail such as a phone number for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location2Text__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The complete address of the location where a patient encounter occurs.

### Location2TypeCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the type of location where the patient encounter occurs.

### Location2TypeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the type of location where the patient encounter occurs.

### Location2TypeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the type of location where the patient encounter occurs.

### Location2Type__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of location where the patient encounter occurs.

### Location2Use__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details such as home or office related to a location where a patient encounter occurs.

### Location3City__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The city where a patient encounter occurs.

### Location3Country__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country where a patient encounter occurs.

### Location3Description__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the location where a patient encounter occurs.

### Location3EndDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date when this location is valid as a patient encounter location.

### Location3Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: An external identifier for the location where a patient encounter occurs.

### Location3Line1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The first line in the address of the location where a patient encounter occurs.

### Location3Line2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The second line in the address of the location where a patient encounter occurs.

### Location3Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the location where a patient encounter occurs.

### Location3PostalCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The postal code in the address of the location where a patient encounter occurs.

### Location3StartDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date when the location is valid as the location where a patient encounter occurs.

### Location3State__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The state in the address of the location where a patient encounter occurs.

### Location3TelecomPeriodEnd__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date when a contact detail is valid for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location3TelecomPeriodStart__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date when a contact detail is valid for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location3TelecomSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines a contact detail for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location3TelecomUse__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details such as home, office, or mobile related to contact information for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location3TelecomValue__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact detail such as a phone number for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location3Text__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The complete address of the location where a patient encounter occurs.

### Location3TypeCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the type of location where the patient encounter occurs.

### Location3TypeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the type of location where the patient encounter occurs.

### Location3TypeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the type of location where the patient encounter occurs.

### Location3Type__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of location where the patient encounter occurs.

### Location3Use__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details such as home or office related to a location where a patient encounter occurs.

### Location4City__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The city where a patient encounter occurs.

### Location4Country__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country where a patient encounter occurs.

### Location4Description__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the location where a patient encounter occurs.

### Location4EndDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date when this location is valid as a patient encounter location.

### Location4Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: An external identifier for the location where a patient encounter occurs.

### Location4Line1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The first line in the address of the location where a patient encounter occurs.

### Location4Line2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The second line in the address of the location where a patient encounter occurs.

### Location4Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the location where a patient encounter occurs.

### Location4PostalCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The postal code in the address of the location where a patient encounter occurs.

### Location4StartDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date when the location is valid as the location where a patient encounter occurs.

### Location4State__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The state in the address of the location where a patient encounter occurs.

### Location4TelecomPeriodEnd__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date when a contact detail is valid for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location4TelecomPeriodStart__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date when a contact detail is valid for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location4TelecomSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines a contact detail for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location4TelecomUse__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details such as home, office, or mobile related to contact information for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location4TelecomValue__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact detail such as a phone number for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location4Text__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The complete address of the location where a patient encounter occurs.

### Location4TypeCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the type of location where the patient encounter occurs.

### Location4TypeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the type of location where the patient encounter occurs.

### Location4TypeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the type of location where the patient encounter occurs.

### Location4Type__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of location where the patient encounter occurs.

### Location4Use__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details such as home or office related to a location where a patient encounter occurs.

### Location5City__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The city where a patient encounter occurs.

### Location5Country__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country where a patient encounter occurs.

### Location5Description__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the location where a patient encounter occurs.

### Location5EndDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date when this location is valid as a patient encounter location.

### Location5Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: An external identifier for the location where a patient encounter occurs.

### Location5Line1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The first line in the address of the location where a patient encounter occurs.

### Location5Line2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The second line in the address of the location where a patient encounter occurs.

### Location5Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the location where a patient encounter occurs.

### Location5PostalCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The postal code in the address of the location where a patient encounter occurs.

### Location5StartDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date when the location is valid as the location where a patient encounter occurs.

### Location5State__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The state in the address of the location where a patient encounter occurs.

### Location5TelecomPeriodEnd__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date when a contact detail is valid for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location5TelecomPeriodStart__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date when a contact detail is valid for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location5TelecomSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines a contact detail for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location5TelecomUse__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details such as home, office, or mobile related to contact information for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location5TelecomValue__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact detail such as a phone number for this location. Communication devices available at the location can include phone numbers, fax numbers, mobile numbers, email addresses, and websites.

### Location5Text__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The complete address of the location where a patient encounter occurs.

### Location5TypeCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the type of location where the patient encounter occurs.

### Location5TypeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the type of location where the patient encounter occurs.

### Location5TypeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the type of location where the patient encounter occurs.

### Location5Type__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of location where the patient encounter occurs.

### Location5Use__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details such as home or office related to a location where a patient encounter occurs.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The EHR encounter ID. Limit: 255 characters.

### Patient__c

-   **Type**: reference
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The patient’s name. Lookup to EhrPatient__c.

### PeriodEnd__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date and time when the period is valid for this patient encounter.

### PeriodStart__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date and time when the period is valid for this patient encounter.

### PriorityCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the urgency of the patient encounter.

### PriorityLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the urgency of the patient encounter.

### PrioritySystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the urgency of the patient encounter.

### Priority__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An indication of the urgency of the patient encounter. Examples include immediate, emergency, urgent, semi-urgent, and non-urgent.

### ReasonCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the reason why the patient encounter occurs. For admissions, the reason can be used for a coded admission diagnosis.

### ReasonLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the reason why the patient encounter occurs. For admissions, the reason can be used for a coded admission diagnosis.

### ReasonSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the reason why the patient encounter occurs. For admissions, the reason can be used for a coded admission diagnosis.

### Status__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An indication of the status of the patient encounter. Examples include planned, arrived, in-progress, onleave, finished, and cancelled.

### TypeCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the specific type of patient encounter. Examples of types include e-mail consultation, surgical day-care, skilled nursing, and rehabilitation.

### TypeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the specific type of patient encounter. Examples of types include e-mail consultation, surgical day-care, skilled nursing, and rehabilitation.

### TypeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the specific type of patient encounter. Examples of types include e-mail consultation, surgical day-care, skilled nursing, and rehabilitation.

## Usage

A patient encounter is characterized by the setting in which it occurs. For example, the encounter can be ambulatory, emergency, home health, inpatient, or virtual. An encounter encompasses the lifecycle from pre-admission to discharge (for inpatient encounters). During the encounter the patient can move from practitioner to practitioner and location to location.

