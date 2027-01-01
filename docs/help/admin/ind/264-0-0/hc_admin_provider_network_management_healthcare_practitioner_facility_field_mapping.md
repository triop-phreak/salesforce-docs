---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5613fca7fe05d6a4e9cfdb73d6e199fd8d72f9170340ee10b95cd9177597a64b
title: Healthcare Practitioner Facility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_healthcare_practitioner_facility_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_healthcare_practitioner_facility_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5b4f5ba981fae9fbab684a2466ab099f7bb4051c6764e1aa47c62a028de520c
description: Represents the different locations in which a practitioner provides services.
products:
  - Health
release: "264"
---
# Healthcare Practitioner Facility

Represents the different locations in which a practitioner provides services.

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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important The fields that capture status are mandatory. Mark the fields that are named isActive as **Yes** or **No** to indicate the status.

 
| **Canonical FIELD NAME** | **Equivalent PNM Data Model Field Name** |
| --- | --- |
| HealthcarePractitionerFacility\_<Suffix>EffectiveFrom | EffectiveFrom |
| HealthcarePractitionerFacility\_<Suffix>EffectiveTo | EffectiveTo |
| HealthcarePractitionerFacility\_<Suffix>GenderRestriction | GenderRestriction |
| HealthcarePractitionerFacility<Suffix>HighestValidAge | HighestValidAge |
| HealthcarePractitionerFacility<Suffix>InitialStartDate | InitialStartDate |
| HealthcarePractitionerFacility<Suffix>IsActive | IsActive |
| HealthcarePractitionerFacility<Suffix>IsDirectoryPrint | IsDirectoryPrint |
| HealthcarePractitionerFacility<Suffix>IsPrimaryCarePhysician | IsPrimaryCarePhysician |
| HealthcarePractitionerFacility<Suffix>IsPrimaryFacility | IsPrimaryFacility |
| HealthcarePractitionerFacility<Suffix>LowestValidAge | LowestValidAge |
| HealthcarePractitionerFacility<Suffix>Name | Name |
| HealthcarePractitionerFacility<Suffix>TerminationDate | TerminationDate |
| HealthcarePractitionerFacility<Suffix>TerminationReasonCode | TerminationReasonCode |