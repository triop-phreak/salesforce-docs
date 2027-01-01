---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48cef4b00826398760ee2b100e0e74a2525e7b6e436461ecdf8a299b4643a514
title: Clone a Component's FlexCard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_clone_a_component_s_flexcard_649602.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_clone_a_component_s_flexcard_649602.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f02bd009458dfba5c588f0484584513d7d8f6f4a57c1122d74e632c8ddea639
description: When you want to customize a component for the Vlocity Insurance Broker or Policyholder Experience site, the first task is to clone the component's FlexCard.
products:
  - Insurance
release: "264"
---
# Clone a Component's FlexCard

When you want to customize a component for the Vlocity Insurance Broker or Policyholder Experience site, the first task is to clone the component's FlexCard.

The highlighted area in this flow shows where you are in the process of customizing Experience components:

![Illustrates the component customization flow with the first step highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/customizeportalcomponents_clone.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip

If you plan to customize a bunch of Experience components, you can clone them all first, then move on to the next step to customize them.

1. From the FlexCard Designer list view, open the version of the card you want to clone.
2. Along the top right above the card, click **Clone**.
3. On the **Clone Card** modal, enter a new name for the card.
4. (Optional) Make changes to any other fields on the modal that you want.
5. Click **Clone**.

The system opens the new card.

This card includes all the configurations of the original you cloned, including calls to data sources such as LWCs and Omnistudio Data Mappers.

[Manage the Data Source for an Experience Component](https://help.salesforce.com/s/articleView?id=ind.insurance_manage_the_data_source_for_an_experience_component_649647.htm&release=264.0.0&type=5 "Some Experience components use data sources to pull in information to display.")