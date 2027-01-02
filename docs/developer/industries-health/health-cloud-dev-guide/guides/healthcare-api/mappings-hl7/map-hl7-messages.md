---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ae38421fc4d80ec4565b64bf7d7ffb45994a69ac28187735f58b6def28b84ed
title: HL7 v2.3 Messages Supported in Salesforce Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-messages.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f510915ca4c879725ae3e9004f6928c75d930c3f0e13f77b52f1b229fe84e23b
products:
  - Life Sciences
---

# HL7 v2.3 Messages Supported in Salesforce Standard Objects

Salesforce Standard objects support ADT, ORM, ORU, MDM, VXU, and RDE messages from HL7 v2.3 based systems.

These messages can be stored in Salesforce by mapping their constituent segments to fields in Salesforce standard objects.

-   **Admission, Discharge, and Transfer (ADT)**

    -   [Patient Identification (PID)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pid.md)
    -   [Patient Visit (PV1)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pv1.md)
    -   [Patient Visit - Additional Information (PV2)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pv2.md)
    -   [Observation Segment (OBX)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-obx.md)
    -   [Patient Allergy Information (AL1)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-al1.md)
-   **Order Message (ORM_O01)**

    -   [Patient Identification (PID)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pid.md)
    -   [Patient Visit (PV1)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pv1.md)
    -   [Patient Visit - Additional Information (PV2)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pv2.md)
    -   [Patient Allergy Information (AL1)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-al1.md)
    -   [Common Order Segment (ORC)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-orc.md)
-   **Unsolicited Transmission of an Observation Message (ORU_R01)**

    -   [Patient Identification (PID)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pid.md)
    -   [Patient Visit (PV1)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pv1.md)
    -   [Patient Visit - Additional Information (PV2)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pv2.md)
    -   [Common Order Segment (ORC)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-orc.md)
    -   [Observation Request Segment (OBR)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-obr.md)
    -   [Observation Segment (OBX)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-obx.md)
-   **Unsolicited Vaccination Record Update (VXU_V04)**

    -   [Patient Identification (PID)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pid.md)
    -   [Patient Visit (PV1)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pv1.md)
    -   [Patient Visit - Additional Information (PV2)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pv2.md)
    -   [Common Order Segment (ORC)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-orc.md)
    -   [Pharmacy Administration Segment (RXA)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-rxa.md)
    -   [Pharmacy Route Segment (RXR)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-rxr.md)
    -   [Observation Segment (OBX)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-obx.md)
-   **Pharmacy/Treatment Encoded Order Message (RDE_O01)**

    -   [Patient Identification (PID)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pid.md)
    -   [Patient Visit (PV1)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pv1.md)
    -   [Patient Visit - Additional Information (PV2)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pv2.md)
    -   [Patient Allergy Information (AL1)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-al1.md)
    -   [Common Order Segment (ORC)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-orc.md)
    -   [Pharmacy Encoded Order Segment (RXE)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-rxe.md)
    -   [Pharmacy Route Segment (RXR)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-rxr.md)
    -   [Pharmacy Component Order Segment (RXC)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-rxc.md)
    -   [Observation Segment (OBX)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-obx.md)

