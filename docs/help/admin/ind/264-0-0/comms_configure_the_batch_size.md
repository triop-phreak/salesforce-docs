---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e12c4cc3a11a8089d84c2700970e8bb6fcdc6d936a470f38e786eb4c17c44099
title: Configure the Batch Size
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_the_batch_size.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_the_batch_size.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 305e8342e58b8932abf0ddd24a270e470bc7d9bbe999fe1aa40563d21d5cacdb
description: You can determine the number of group members to the process by configuring the batch size for the following cards in the OmniScript Designer.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure the Batch Size

You can determine the number of group members to the process by configuring the batch size for the following cards in the OmniScript Designer.

- Multi-Service/ApplytoGroup — For ApplytoGroup, set the Batch Size to 1. This allows you to copy and update one Quote or Order at a time.
- MultiService/PriceAndValidate — For PriceAndValidate, set the Batch Size to 1. This allows you to process one Quote or Order at a time and price and validate it using Industries CPQ.
- MultiService/Checkout — For Checkout, set the Batch Size to 1. This allows you to process one Quote at a time, convert it into an Order, and then create assets using Industries CPQ.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)

Tip

Salesforce recommends that you keep the batch size low to avoid the max SOQL Salesforce and heap size limit.

1. Log in to Salesforce.
2. From the App Launcher, search for Vlocity OmniScript Designer and launch it.
3. Search for ApplytoGroup. The **MultiService/ApplytoGroup** card is displayed.
4. Create a copy and click the card to open it.
5. Click **SetApplytoGroupIPName**.
6. Set the **BatchSize**, for example, `Batch Size = 1`.
7. Follow steps 4 through 6 to set the batch size for Price and Validate and the Checkout cards.
8. Click **Save**.