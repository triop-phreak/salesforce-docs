---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfcd9982d0173af92890d3cd457e99b30648849d513e0f2f7e08ac1783e1a370
title: Contact Point and Activation Membership Filtering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation_filtering_main.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_main.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 668266180937650f542683e81e0f769d9e3dd6a8c5c0084d3ac732100e6f8a1d
description: Personalize marketing communications by having more control on who you’re reaching out to through contact points and the activation membership in Data 360. Use filters to control the volume and variety of data to use in marketing segments.
products:
  - Data 360
release: "264"
---
# Contact Point and Activation Membership Filtering

Personalize marketing communications by having more control on who you’re reaching out to through contact points and the activation membership in Data 360. Use filters to control the volume and variety of data to use in marketing segments.

To understand how Contact Point and Activation Membership Filtering works, review these use cases for the fictional insurance company, Cumulus Bank and Financial Services.

## Use Case: Email a Contract Renewal Notification (B2B)

Email decision-makers at a specific business about an expiring contract using their primary work email address.

## Use Case: Email a New Service Promo Notification (B2C)

Email customers about new services that have provided consent and opted in to receive advertisements.

## Use Case: Text a Policy Change SMS Notification (B2C)

Send an SMS message to customers living in California about their upcoming policy changes that have consented and provided their phone number.

## Related Content

To guide you through these use cases, we suggest these resources.

![Doc icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/page_52.png) [_Salesforce Help_: Activation Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_targets.htm&release=264.0.0&type=5 "Depending on your use case, data can be activated to various targets, from file storage, external activation, or to other data model objects (DMOs) in Data 360. Once you know where you want to act on the segmented data from Data 360, create activation targets for each platform.")

![doc icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/page_52.png) [_Salesforce Help_: Activation for a Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_for_a_segment.htm&release=264.0.0&type=5 "Activation is the process that publishes a segment to activation platforms in Data 360. Before you activate your segments, it's important to review some activation concepts.")

![doc icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/page_52.png) [_Salesforce Help_: Contact Points and Source Priority Order](https://help.salesforce.com/s/articleView?id=data.c360_a_contact_points.htm&release=264.0.0&type=5 "Contact point selection determines which objects and fields are included in an activation and sent to an activation target. Use the source priority order to determine which contact point value is selected for the activation.")

![doc icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/page_52.png) [_Salesforce Help_: Data Cloud Glossary of Terms](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&type=5&language=en_US)

![second trailhead icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/trail_60.png) [_Trailhead_: Segmentation and Activation](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-segmentation)

![footer image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/SalesforceCDP_Divider-Banner.png)

1. **[Email a Contract Renewal Notification (B2B) Use Case](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc1_contract_main.htm&release=264.0.0&type=5)**  
    Cumulus Bank wants to email decision-makers at a specific business about an expiring contract. Before sending the email, the bank ensures that it has consent for each email address to receive emails about contract renewals.
2. **[Email a New Service Promo Notification (B2C) Use Case](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc2_service_main.htm&release=264.0.0&type=5)**  
    Cumulus Bank wants to send an email message to customers about new services. They want to ensure that only customers who have provided consent and opted in to receive advertisements are the ones receiving the emails.
3. **[Text a Policy Change SMS Notification (B2C) Use Case](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc3_policy_main.htm&release=264.0.0&type=5)**  
    Cumulus Bank wants to send a SMS message to notify their customers living in California to check their account about upcoming policy changes. They want to ensure they’re including all phone contact points available for their customers that have provided consent.