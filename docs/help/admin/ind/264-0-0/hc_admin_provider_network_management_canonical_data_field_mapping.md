---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d84df56d5207e06b48d8667f2df6019f440c2c1262c7ec21c3f29abcd7b1a7a0
title: Accelerate Roster Mapping with Canonical DLO Template and GenAI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_canonical_data_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_canonical_data_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df96dc938468e99aab7456e3cb60957986367860711c7dd74c8644cbe13bb82c
description: Simplify and standardize the processing of provider roster files by using a Canonical Data Lake Object (DLO) Template. Use Generative AI to automatically map roster fields to this template, replacing manual configuration with smart, AI-driven suggestions. Transform incoming data into a unified format, ensuring seamless mapping, transformation, and ingestion into the Provider Network Management (PNM) data model.
products:
  - Health
release: "264"
---
# Accelerate Roster Mapping with Canonical DLO Template and GenAI

Simplify and standardize the processing of provider roster files by using a Canonical Data Lake Object (DLO) Template. Use Generative AI to automatically map roster fields to this template, replacing manual configuration with smart, AI-driven suggestions. Transform incoming data into a unified format, ensuring seamless mapping, transformation, and ingestion into the Provider Network Management (PNM) data model.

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
              <strong>Unlimited</strong> Editions of Health Cloud with the Health Cloud Provider Network Management
              Add-on and Health Care Analytics Plus licenses
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Advantages of Using the Canonical DLO Template

Standardize Data Mapping: Convert roster file columns into a consistent structure that aligns with Salesforce fields, eliminating discrepancies caused by varying file formats.

Streamline Data Preparation: A pre-defined canonical dataset maps incoming roster fields to the target Salesforce fields. Admins can extend or update the dataset for custom mapping and transformations.

Accelerate Data Ingestion: Prepare data in the correct format for smooth updates to multiple Salesforce objects in the PNM data model while reducing errors.

Support Customization: Extend the canonical model to handle custom fields or entities for specific business needs. Upload data into multiple objects such as Provider, Provider Contract, and other PNM data model objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note In the Canonical DLO, a suffix is added to field names where the fields can have more than one value.

For example; ProviderEducation<Suffix>CompletionDate becomes ProviderEducation1CompletionDate, ProviderEducation2CompletionDate, and so on to accommodate multiple education entries for a provider’s educational background.

- **[Contact](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_contact_field_mapping.htm&release=264.0.0&type=5)**  
    Represents a contact, which is a person associated with an account.
- **[Board Certification](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_board_certification_field_mapping.htm&release=264.0.0&type=5)**  
    Represents the practitioner's board certifications such as being board-certified in cardiology and cardiovascular disease.
- **[Business License](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_business_license_field_mapping.htm&release=264.0.0&type=5)**  
    Represents an authorization issued by a regulatory agency.
- **[Healthcare Practitioner Facility](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_healthcare_practitioner_facility_field_mapping.htm&release=264.0.0&type=5)**  
    Represents the different locations in which a practitioner provides services.
- **[Healthcare Provider](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_healthcare_provider_field_mapping.htm&release=264.0.0&type=5)**  
    Represents business-level details about the provider organization or the practitioner.
- **[Healthcare Provider NPI](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_healthcare_provider_npi_field_mapping.htm&release=264.0.0&type=5)**  
    Represents identifiers from the National Provider Identifier that are assigned to every facility and licensed practitioner in the United States. Also includes NPI assigned date, primary mailing address on file, and so on.
- **[Healthcare Provider Service\_<Suffix>](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_healthcare_provider_service_field_mapping.htm&release=264.0.0&type=5)**  
    Represents a junction object between a HealthcareService and a HealthcareProvider or HealthcareFacility or HealthcarePractitionerFacility.
- **[Healthcare Provider Specialty\_<Suffix>](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_healthcare_provider_specialty_field_mapping.htm&release=264.0.0&type=5)**  
    Represents specialties for a practitioner or a provider service organization. A provider can have multiple specialties such as anesthesiology and cardiovascular.
- **[Healthcare Provider Taxonomy\_<Suffix>](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_healthcare_provider_taxonomy_field_mapping.htm&release=264.0.0&type=5)**  
    Represents taxonomy or subspecialty codes for a practitioner or facility. A provider or facility can have multiple taxonomies.
- **[Person Education\_<Suffix>](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_person_education_field_mapping.htm&release=264.0.0&type=5)**  
    Represents information about professional education for a person applying for a license or permit.
- **[Person Employment\_<Suffix>](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_person_employment_field_mapping.htm&release=264.0.0&type=5)**  
    Represents information about a person’s employment.
- **[Award](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_award_field_mapping.htm&release=264.0.0&type=5)**  
    Represents a person's or organization's professional awards.
- **[Contact Profile\_<Suffix>](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_contact_profile_field_mapping.htm&release=264.0.0&type=5)**  
    Represents information about an individual, such as their ethnicity, citizenship, birth place, race, and so on.
- **[Person Language\_<Suffix>](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_person_language_profile_field_mapping.htm&release=264.0.0&type=5)**  
    Represents the use and preference information about a person’s language.