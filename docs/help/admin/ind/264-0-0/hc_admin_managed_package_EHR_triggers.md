---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a963cd28ac11c1ae2483445a727dffd404b947d7ac7271ff306dc43128fa1709
title: Managed Package Triggers that Check for an Enabled Org Preference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_managed_package_EHR_triggers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_managed_package_EHR_triggers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af14994abe80e63436de18a239110537199c2cd87db8cd6ab2b7dcc7dc95d218
description: Health Cloud has a set of managed package triggers that check if the existingHealthCloudOrg org preference is enabled. These triggers help users ‌perform operations on the relevant package objects.
products:
  - Health
release: "264"
---
# Managed Package Triggers that Check for an Enabled Org Preference

Health Cloud has a set of managed package triggers that check if the existingHealthCloudOrg org preference is enabled. These triggers help users ‌perform operations on the relevant package objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

These triggers are specific to ‌managed package objects and aren’t required or available on the core Salesforce platform. However, the functionality of these triggers is carried over and is built-in on the platform as part of object validations for the equivalent standard objects.

- Objects in the Electronic Health Record (EHR) data model of the managed package are superseded by objects in the FHIR R4-aligned clinical data model of the core Salesforce platform. To enable the clinical data model objects on the platform, from Setup, go to the FHIR R4 Support Settings page, and turn on **FHIR-Aligned Data Model**.
- Other managed package objects in this list are superseded by objects in the standard Health Cloud data model.

Let's take a look at the managed package triggers that check for an org preference.

 
| Package Trigger | Purpose |
| --- | --- |
| HcEhrAllergyIntoleranceTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrAllergyIntolerance object. |
| HcEhrConditionRelatedItemTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrConditionRelatedItem object. |
| HcEhrConditionTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrCondition object. |
| HcEhrDeviceTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrDevice object. |
| HcEhrDosageInstructionTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrDosageInstruction object. |
| HcEhrEncounterAccomodationTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrEncounterAccomodation object. |
| HcEhrEncounterParticipantTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrEncounterParticipant object. |
| HcEhrEncounterTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrEncounter object. |
| HcEhrImmunizationReactionTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrImmunizationReaction object. |
| HcEhrImmunizationTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrImmunization object. |
| HcEhrMedicationPrescriptionTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrMedicationPrescription object. |
| HcEhrMedicationStatementTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrMedicationStatement object. |
| HcEhrObservationTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrObservation object. |
| HcEhrPatientCareProviderTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrPatientCareProvider object. |
| HcEhrPatientContactTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrPatientContact object. |
| HcEhrPatientTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrPatient object. |
| HcEhrPractitionerIdentityTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrPractitionerIdentity object. |
| HcEhrPractitionerQualificationTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrPractitionerQualification object. |
| HcEhrPractitionerRoleTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrPractitionerRole object. |
| HcEhrPractitionerTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrPractitioner object. |
| HcEhrRelatedObservationTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrRelatedObservation object. |
| HcEhrRelatedPersonTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the EhrRelatedPerson object. |
| HcProviderTrigger.trigger | Checks whether the existingHealthCloudOrg org preference is enabled. If the preference isn't enabled, an error appears when users perform an insert or update action on the Provider object. |