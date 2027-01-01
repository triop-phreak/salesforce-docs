---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3b3ac1678a8d8688686c054f3342b1f655853cf4646b801b34df0d968b2c3c6
title: The Clinical Data Model and FHIR
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_clinical_data_model_fhir.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_clinical_data_model_fhir.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44cd35b248284de49e024d57622ccf02f4bf903039fe817308054e24192b0445
description: The Clinical data model is built to align with the Fast Healthcare Interoperability Resources (FHIR) specification, which is an open API standard for the exchange of healthcare information. The FHIR standard is defined by Health Level 7 (HL7), the organization that also defined the HL7 messaging standard.
products:
  - Life Sciences
release: "264"
---
# The Clinical Data Model and FHIR

The Clinical data model is built to align with the Fast Healthcare Interoperability Resources (FHIR) specification, which is an open API standard for the exchange of healthcare information. The FHIR standard is defined by Health Level 7 (HL7), the organization that also defined the HL7 messaging standard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

The standard objects in the Clinical data model store all sorts of clinical data, including conditions, medications, encounters, immunizations, procedures, and so on. The Life Sciences Cloud implementation of FHIR aligns with FHIR v4.0.1.

To verify the FHIR (Fast Healthcare Interoperability Resources) R4-aligned clinical data model for Life Sciences Cloud is enabled in your org, search for and then select **FHIR R4 Support Settings** under Life Sciences Cloud in Setup. If the **FHIR-Aligned Data Model** setting is not enabled for your org, enable it now.

## The FHIR-Aligned Clinical Data Model

Life Sciences Cloud’s clinical data model maps closely to FHIR R4 specification, but with a few minor differences.

- The new clinical data model supports most of the FHIR R4 attributes, except certain instances that aren’t relevant for the typical Life Sciences Cloud user.
- Entities like Identifier and Code Set have more attributes than their FHIR R4 counterparts. These extra fields increase data usability across the Salesforce platform and support specific needs of certain features in Life Sciences Cloud.
- FHIR R4 typically defines zero-to-one, zero-to-many, one-to-one, or one-to-many values for each attribute. However, the Salesforce platform doesn’t support one-to-many and zero-to-many values for a field, except in multi-select picklists. Instead, Salesforce uses child objects that can create multiple records that all reference the same parent record to achieve this type of logical zero/one-to-many values. For instance, an encounter can have multiple providers participating in it. To support this scenario, Salesforce has the Clinical Encounter Provider child object. This child object has records representing each provider in an encounter, and each of these records reference the record of the encounter that these providers were a part of.