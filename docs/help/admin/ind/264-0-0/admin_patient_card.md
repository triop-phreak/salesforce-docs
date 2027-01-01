---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cfd9cadba51561d0d9f3822b007f3979e87884166d3c3b457010dca1110d4d0
title: Patient Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_patient_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_patient_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e0edac7dd5edd3cb676ec7a10ab6dbbc92996de22cb9ae751cc9f7382dea1cc
description: Show patient information on the Account record page with Advanced Patient Card or Patient Profile. Patient Profile uses the Patient Card component.
products:
  - Health
release: "264"
---
# Patient Card

Show patient information on the Account record page with Advanced Patient Card or Patient Profile. Patient Profile uses the Patient Card component.

Health Cloud provides two components for the Account Lightning record page. Choose the component that matches the patient summary you want to show.

- Advanced Patient Card uses an Omnistudio Flexcard. It shows up to three records from each standard or custom object that references the Account. See [Advanced Patient Card](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_patient_card.htm&release=264.0.0&type=5 "The Advanced Patient Card uses Flexcards from Omnistudio to deliver greater flexibility and ease of use. To show the card on patient accounts, add the HealthCloudPtCardPatientCard Flexcard component to your Account Layout page.").
- Patient Profile uses the Patient Card Lightning web component. In Lightning App Builder, the component label is Patient Card. Select the Provider persona for a clinical summary or the Payer persona for a coverage summary. See [One-Card Patient Summary with Patient Profile](https://help.salesforce.com/s/articleView?id=ind.hc_admin_patient_profile_lwc.htm&release=264.0.0&type=5 "Patient Profile summarizes one patient for a Provider or Payer persona. To show the card on patient accounts, add the Patient Card component to your Account Lightning record page.").

The Health Cloud console has its own Patient Card. Advanced Patient Card and Patient Profile are the components for the Account Lightning record page.

- **[Advanced Patient Card](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_patient_card.htm&release=264.0.0&type=5)**  
    The Advanced Patient Card uses Flexcards from Omnistudio to deliver greater flexibility and ease of use. To show the card on patient accounts, add the HealthCloudPtCardPatientCard Flexcard component to your Account Layout page.
- **[One-Card Patient Summary with Patient Profile](https://help.salesforce.com/s/articleView?id=ind.hc_admin_patient_profile_lwc.htm&release=264.0.0&type=5)**  
    Patient Profile summarizes one patient for a Provider or Payer persona. To show the card on patient accounts, add the **Patient Card** component to your Account Lightning record page.