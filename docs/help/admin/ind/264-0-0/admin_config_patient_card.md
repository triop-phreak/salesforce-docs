---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e36d182117f5d690cf5e2002e50f58d5940c63bfe80c9b0c292774441301057
title: Customize Medical Data on the Patient Card Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_config_patient_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_config_patient_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99a9e876193127b6e1d02ea7d4988e27f6359784fce425177340c64f87a97ecb
description: The Patient Card helps care coordinators track a patient’s condition at a glance by showing data from various objects that store the patient’s health data. Remove unneeded fields from the Patient Card, or add fields from any object that has a reference to the patient record.
products:
  - Health
release: "264"
---
# Customize Medical Data on the Patient Card Component

The Patient Card helps care coordinators track a patient’s condition at a glance by showing data from various objects that store the patient’s health data. Remove unneeded fields from the Patient Card, or add fields from any object that has a reference to the patient record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The delivered fields on the Patient Card are based on objects in the EHR Data Model. If you’re using the Clinical Data Model, add fields to the Patient Card based on the Clinical Data Model objects, then delete the delivered fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To display a patient's medical information without the Health Cloud managed package, see [Advanced Patient Card](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_patient_card.htm&release=264.0.0&type=5 "The Advanced Patient Card uses Flexcards from Omnistudio to deliver greater flexibility and ease of use. To show the card on patient accounts, add the HealthCloudPtCardPatientCard Flexcard component to your Account Layout page.").

- **[Add a Field to the Patient Card Component](https://help.salesforce.com/s/articleView?id=ind.admin_patient_card_configuration.htm&release=264.0.0&type=5)**  
    To add a field to the Patient Card component, first create a formula field to filter which records to display, then create a Patient Card Configuration record.
- **[Sample Override Filter Field Formulas for the Clinical Data Model](https://help.salesforce.com/s/articleView?id=ind.admin_patient_card_cdm_templates.htm&release=264.0.0&type=5)**  
    Use these formulas as is, or as a starting point to create your own formulas, to filter records in the Clinical Data Model.
- **[Remove a Field from the Patient Card Component](https://help.salesforce.com/s/articleView?id=ind.hc_remove_fields_from_patient_card.htm&release=264.0.0&type=5)**  
    To remove a field from the Patient Card component, delete the corresponding Patient Card Configuration record.
- **[Automatically Refresh the Patient Card](https://help.salesforce.com/s/articleView?id=ind.hc_console_automate_refreshing_the_patient_card_with_a_platform_event.htm&release=264.0.0&type=5)**  
    It’s critical to display the most recent clinical information about a patient on the Patient Card. Create an Apex trigger that refreshes the Patient Card whenever data is updated.