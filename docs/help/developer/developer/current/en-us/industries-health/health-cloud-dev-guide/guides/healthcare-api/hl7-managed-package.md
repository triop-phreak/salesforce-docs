---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 839260b4b13c0a9bcd5127b7f9f47d1785b5a1b0581b4a94def1c59aa4125960
title: Working With Electronic Health Records (Managed Package)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hl7-managed-package.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hl7-managed-package.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68097cf8826d0694514227a94284967b6235e4efb04d652c724585b525709010
products:
  - Health
---

# Working With Electronic Health Records (Managed Package)

HL7 (Health Level Seven) is a standard for exchanging electronic health records (EHR). You can parse EHR data transmitted via HL7 data messages and store it in the Salesforce Health Cloud data model.

Salesforce is committed to interoperability and the use of standards to facilitate the exchange of health data. As a voting member of HL7.org, Salesforce can share excerpts of HL7 standards, post the standards on Salesforce digital assets, and use HL7 organizational and “Care Connected” logos. Here we reference some of the key data elements in the HL7 standards to facilitate mapping to the Salesforce data model.

**note:** Elements that aren't mapped here are not yet supported. We are continuing to map additional elements.

-   **[Storing HL7 Admission, Discharge, Transfer (ADT) Data in the Packaged EHR Data Model](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hl7-adt.md#storing-hl7-admission-discharge-transfer-adt-data-in-the-packaged-ehr-data-model)**  


    The HL7 Admission, Discharge, Transfer (ADT) message handles information such as the identity of the patient, the patient’s next of kin, patient visits, payers, and allergies. Data elements in ADT messages are stored in the Salesforce Account and Contact objects and in Health Cloud custom objects in the packaged EHR data model. Elements are listed here in order of sequence number in the HL7 standard.

-   **[Storing HL7 Clinical Document Architecture (CDA) Data in the Packaged EHR Data Model](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hl7-cda.md#storing-hl7-clinical-document-architecture-cda-data-in-the-packaged-ehr-data-model)**  


    Clinical Document Architecture (CDA) is a document markup standard that specifies the structure and semantics of clinical documents for the purpose of exchange between health care providers and patients.

-   **[Storing HL7 Observation Results (ORU) Data in the Packaged EHR Data Model](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hl7-oru.md#storing-hl7-observation-results-oru-data-in-the-packaged-ehr-data-model)**  


    The ORU message transmits observations and results from the producing system (such as an EKG or MRI system) to the ordering system (such as a physician's office).

-   **[Storing FHIR Data in the Packaged EHR Data Model](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/fhir.md#storing-fhir-data-in-the-packaged-ehr-data-model)**  


    The FHIR (Fast Healthcare Interoperability Resources) specification is offered as a consistent, easy to implement, and rigorous mechanism for exchanging data between healthcare applications. It can be used as a stand-alone data exchange standard or in combination with other standards, such as HL7.


