---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 577c3726735a24e53ebe0f23f145cdc8ae361719bf24e61646f45a19b262c74a
title: Display Information on the Patient Info Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_patient_info_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_patient_info_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67b0b455a326304db87475884562db501d5d97ac1229e566499d6a5e6834120e
description: The Patient Info component, which is part of the patient or member information section of the Health Cloud Console, shows essential identification information about the person, including a thumbnail photo when one is available. This component isn’t customizable.
products:
  - Health
release: "264"
---
# Display Information on the Patient Info Component

The Patient Info component, which is part of the patient or member information section of the Health Cloud Console, shows essential identification information about the person, including a thumbnail photo when one is available. This component isn’t customizable.

![Patient info](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_patient_info_component.png)

The information on the Patient Info component comes from the patient’s contact record and from Chatter.

 
| Information | Source |
| --- | --- |
| Thumbnail photo | Chatter profile photo |
| Patient or member name | Contact **Name** |
| Date of birth and age | Contact **Birthdate** |
| Gender | Contact **Gender** |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To display patient information without the Health Cloud managed package, see [Advanced Patient Card](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_patient_card.htm&release=264.0.0&type=5 "The Advanced Patient Card uses Flexcards from Omnistudio to deliver greater flexibility and ease of use. To show the card on patient accounts, add the HealthCloudPtCardPatientCard Flexcard component to your Account Layout page.").

#### See Also

- [Set Up Your Chatter Profile](https://help.salesforce.com/s/articleView?id=xcloud.basics_intro_setting_up_chatter_profile.htm&type=5&language=en_US)
- [Customize Patient or Member Information (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_patient_card_overview.htm&release=264.0.0&type=5 "Provide care coordinators and managers with important information about a patient or member by configuring components in the console. Arrange the Highlights Panel, Patient Card, Patient Info, and Patient Navigation components to fit the way your care coordinators work.")