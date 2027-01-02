---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b9c419eab4ef786bf98b596fe4d6d38daca7c659c1e9403e05a5a787889873b
title: Health Cloud Referral Management Fields on Contact, Lead, and Opportunity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-referral-management-data-model-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-referral-management-data-model-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b42c9bffd8a56a3640ab15e8c8e1f38e3f5994bed1d3952c3c5404eaae6270f
products:
  - Health
---

# Health Cloud Referral Management Fields on Contact, Lead, and Opportunity

Standard and custom fields extend the Contact, Lead, and Opportunity objects for use in Health Cloud to represent information about referral management.

## Contact

These custom fields on the Contact standard object support referral management.

-   `ConvertedReferrals__c`
-   `ReferrerScore__c`
-   `TotalReferrals__c`

## Lead

These custom fields on the Lead standard object support referral management.

-   `AnticipatedDischargeDate__c`
-   `Diagnosis__c`
-   `DischargeDate__c`
-   `EmergencyContactFirstName__c`
-   `EmergencyContactLastName__c`
-   `EmergencyContactPhone__c`
-   `EmergencyContactRelationship__c`
-   `Face-to-FaceEncounterDate__c`
-   `Gender__c`
-   `Homebound__c`
-   `InsuranceGroupId__c`
-   `InsuranceMemberId__c`
-   `InsuranceType__c`
-   `IsOutOfNetwork__c`
-   `Language__c`
-   `PrimaryCareProvider__c`
-   `PrimaryDiagnosisDescription__c`
-   `PrimaryInsurance__c`
-   `Priority__c`
-   `ReasonforDisqualification`
-   `ReasonForOutOfNetworkReferral__c`
-   `ReasonForReferral__c`
-   `ReferralStatus__c`
-   `ReferredToOrganization__c`
-   `ReferredToPractitioner__c`
-   `ReferredToUser__c`
-   `ReferrerAdmitDate__c`
-   `ReferringContactName__c`
-   `ReferringContactPhone__c`
-   `ReferringNPI__c`
-   `ReferringOrganization__c`
-   `ReferringPractitioner__c`
-   `ReferringUser__c`
-   `RelatedAccount__c`
-   `SecondaryDiagnosisDescription__c`
-   `SecondaryInsurance__c`
-   `SecondaryInsuranceID__c`
-   `SigningProvider__c`
-   `Specialty__c`
-   `SSN__c`
-   `Start/ResumptionofCareDate__c`
-   `TypeOfService__c`

## Opportunity

These custom fields on the Opportunity standard object support referral management.

-   `Diagnosis__c`
-   `InsuranceGroupId__c`
-   `InsuranceMemberId__c`
-   `InsuranceType__c`
-   `IsOutOfNetwork__c`
-   `PrimaryInsurance__c`
-   `Priority__c`
-   `ReasonForOutOfNetworkReferral__c`
-   `ReferralReceivedDate__c`
-   `ReferredToOrganization__c`
-   `ReferredToPractitioner__c`
-   `ReferredToUser__c`
-   `ReferringOrganization__c`
-   `ReferringPractitioner__c`
-   `ReferringUser__c`
-   `Specialty__c`
-   `TypeOfService__c`

