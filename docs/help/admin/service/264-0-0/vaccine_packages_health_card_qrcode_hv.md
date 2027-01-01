---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4207fa8f2aa32bc7f458ace9edf0c3e8aa12cdf262f4c4700a9f86f83ccd200b
title: Health Card QR Code Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_packages_health_card_qrcode_hv.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_packages_health_card_qrcode_hv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02c65915bbc252cbb055a0b6dc00e3358e7398cade837fbd163df78560948e8e
description: With SMART Health Cards, individuals can keep copies of their vaccination and lab test result records on hand and share their information with others if they choose. Safety Cloud provides Health Verification from a Health Card QR code.
products:
  - Salesforce Platform
release: "264"
---
# Health Card QR Code Verification

With SMART Health Cards, individuals can keep copies of their vaccination and lab test result records on hand and share their information with others if they choose. Safety Cloud provides Health Verification from a Health Card QR code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

Safety Cloud provides automated verification from a Health Card QR code.

Users can share SMART Health Cards for verification by:

- Selecting **Health Card QR code** from the Health Verification form and uploading an image of the card, in the same way a user uploads an image of their vaccination card.
    
    ![Screenshot of Health Verfication request form showing with an arrow pointing to the Health Card QR Code option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-vaccine_cloud-264-0-0-production-enus/efba81cf-4df2-478b-9074-4524c9b354ed/vaccine_cloud/images/vaccine_pkg_health_ver_request_1.png)
- Presenting the card to the Visualforce barcode scanner page on a verifier’s device, for point-of-entry verification.

Unlike COVID-19 Vaccination Record Cards, SMART Health Cards embed health-related data in a QR code, which can’t be read and analyzed manually by an agent. Instead, Safety Cloud extracts health data from the QR code automatically and analyzes and verifies it programmatically.

This diagram illustrates health verification processing based on how the user submits their SMART Health Card.

![Diagram showing the different ways a user can submit their Health Card QR Code for Health Verificaiton](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-vaccine_cloud-264-0-0-production-enus/efba81cf-4df2-478b-9074-4524c9b354ed/vaccine_cloud/images/safety_cloud_img_hc_qrcode_hv.png)

When a card holder submits their SMART Health Card for verification by presenting it to the Visualforce Scanner page or by uploading an image of it, Safety Cloud extracts and analyzes the QR code and creates a Health Card record.

The newly created Health Card record is linked to the associated Health Verification record and has a Verification Status = New.

## Differentiating Between Vaccination Data and Laboratory Test Data

When Safety Cloud extracts the QR Code from the SMART Health Card, it distinguishes between vaccination data and laboratory report data.

Health Cards containing vaccination data have a [fhirBundle](https://www.hl7.org/fhir/bundle.html). It has one Patient resource, which contains the card holder’s details, and one or more Immunization resources, which contain their vaccine details. In this case, for the payload, Safety Cloud creates a Health Verification record that includes the related Health Card record with the related Dose record.

Health Cards containing Laboratory report data have a fhirBundle. It has one Patient resource, which contains the card holder’s details, and one or more Observation resources, which contain their test reports. In this case, for the payload, Safety Cloud creates a Health Verification record that includes the related Health Card record and related Lab Result record.

For an example of the complete JWS payload data, see [fhir-shc-vaccination-ig/examples/Scenario3Bundle-jws-payload-expanded.json](https://github.com/HL7/fhir-shc-vaccination-ig/blob/master/examples/Scenario3Bundle-jws-payload-expanded.json).

- **[Point-of-Entry Health Verification](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_point_of_entry_hv.htm&release=264.0.0&type=5)**  
    SMART Health Card holders can scan their SMART Health Card for point-of-entry health verification. Safety Cloud provides an out-of-the-box Visualforce barcode scanner page that can be installed on any browser.
- **[Configure the Visualforce Barcode Scanner Page for Point-of-Entry Verification](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_configure_barcode_scanner_hv.htm&release=264.0.0&type=5)**  
    Safety Cloud comes with a Visualforce page that you can use to scan SMART Health Card QR codes. You can load the Visualforce page on any browser. After it’s scanned, the QR code’s payload is extracted and verified by the Safety Cloud health card verification service.
- **[Enable the Known Issuers Directory](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_setup_known_issuers.htm&release=264.0.0&type=5)**  
    As an admin, you can enable the Known Issuer Directories Setup feature to import an up-to-date list of known SMART Health Card issuers. The data from the Known Issuers directory helps Safety Cloud determine whether the SMART Health Card shared by a card holder is valid and credible.