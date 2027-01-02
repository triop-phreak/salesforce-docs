---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c26ab2d3c0f83d552a439f68ef73e34bfbd05026a6c96e0912be5528e55069f
title: Working With Electronic Health Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hl7.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hl7.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb40fd42af915d4b293553e67c268921c677334c32528bea5f9e6ec1f5454819
products:
  - Life Sciences
---

# Working With Electronic Health Records

HL7 (Health Level Seven) is a standard for exchanging electronic health records (EHR). You can parse EHR data transmitted via HL7 data messages and store it in Salesforce.

Salesforce is committed to interoperability and the use of standards to facilitate the exchange of health data. As a voting member of HL7.org, Salesforce can share excerpts of HL7 standards, post the standards on Salesforce digital assets, and use HL7 organizational and “Care Connected” logos. Here we reference some of the key data elements in the HL7 standards to facilitate mapping to the Salesforce data model.

**note:** Elements that aren't mapped here are not yet supported. We are continuing to map additional elements.

-   **[Mapping FHIR v4.0 to Salesforce Standard Objects](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/mappings-fhir/map-fhir-overview.md)**  


    The Fast Health Interoperability Resources (FHIR) standard defined by Health Level Seven (HL7) enables healthcare systems to work seamlessly together enhancing their interoperability. The Clinical Data Model is built to align with HL7’s FHIR R4. However, because of the way the Salesforce platform works, the Salesforce implementation of FHIR R4 isn’t identical to how it’s defined by HL7. Here’s how various FHIR resources map to fields in different standard objects in Salesforce.

-   **[Store HL7 v2.3 Messages in Salesforce Standard Objects](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/mappings-hl7/map-hl7-overview.md)**  


    Like the Fast Health Interoperability Resources (FHIR) standard defined by Health Level Seven (HL7), HL7 v2.3 is also a database framework defined by HL7 to facilitate interoperability between electronic healthcare systems. Because the Clinical Data Model was built to align with FHIR v4.0, it is also compatible with its predecessor HL7 v2.3. However, because of the way the Salesforce platform works, the Salesforce implementation varies from the HL7 recommendations in certain cases such as the data types that are used.


**See Also**  


-   [Electronic Health Records (Managed Package)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-ehr.md)

