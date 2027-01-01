---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a67699f43863f638ea03b3bdd1ff1b9802c5786077b12f5319d0df2998ad793
title: Point-of-Entry Health Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_packages_point_of_entry_hv.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_packages_point_of_entry_hv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a5c876b2a722b5b4872aa078350cd1e5185b397212a4e7f1807022d905537d8
description: SMART Health Card holders can scan their SMART Health Card for point-of-entry health verification. Safety Cloud provides an out-of-the-box Visualforce barcode scanner page that can be installed on any browser.
products:
  - Salesforce Platform
release: "264"
---
# Point-of-Entry Health Verification

SMART Health Card holders can scan their SMART Health Card for point-of-entry health verification. Safety Cloud provides an out-of-the-box Visualforce barcode scanner page that can be installed on any browser.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

When a card holder presents their SMART Health Card to the Visualforce barcode scanner page on a verifier’s device, these processes occur.

1. The Visualforce barcode scanner page uses the device’s front-facing camera to scan the QR code on the SMART Health Card.
2. After it’s scanned, the Health Card Verification service in Salesforce Core extracts and verifies the QR code payload (vaccination data or laboratory test data).
3. The verification results are returned and displayed to the Visualforce page for the verifier and card holder to see.
4. A Health Card record is saved in Salesforce.
    
    The Health Card record represents proof of the scanned SMART Health Card. It also includes information from the SMART Health Card.
    
    Safety Cloud links the Health Card record to the user’s Health Verification record, providing a comprehensive account of the user’s health status.
    
    If the Health Card record associated with the Health Verification record has a status of Verified, you can apply automation logic that says, “Verify each Health Verification record automatically.”
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-vaccine_cloud-264-0-0-production-enus/efba81cf-4df2-478b-9074-4524c9b354ed/images/icon_note.png)
    
    Note A Health Card’s verified' status simply indicates that Safety Cloud read the card’s payload and determined that everything checks out cryptographically. It’s up to the organization to decide if that’s enough for automatic health verification.

#### See Also

- [Configure the Visualforce Barcode Scanner Page for Point-of-Entry Verification](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_configure_barcode_scanner_hv.htm&release=264.0.0&type=5 "Safety Cloud comes with a Visualforce page that you can use to scan SMART Health Card QR codes. You can load the Visualforce page on any browser. After it’s scanned, the QR code’s payload is extracted and verified by the Safety Cloud health card verification service.")
- [Enable the Known Issuers Directory](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_setup_known_issuers.htm&release=264.0.0&type=5 "As an admin, you can enable the Known Issuer Directories Setup feature to import an up-to-date list of known SMART Health Card issuers. The data from the Known Issuers directory helps Safety Cloud determine whether the SMART Health Card shared by a card holder is valid and credible.")