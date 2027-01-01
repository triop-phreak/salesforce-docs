---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77a44996affac0bae3adc9df44d5c3ba48919c4d42add0fe062b5042ad68ea27
title: Attribute Update Logic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_profile_attribute_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_profile_attribute_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1154a3a3aac0e75b3c6056036bcf4a9d4fee9526dcb7ed497457353074db71f0
description: "You can use multiple sources to update attributes. Attributes retain values from authenticated sources such as ETL or Channel: Server (/authevent API) over lower priority sources, such as the web."
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Attribute Update Logic

You can use multiple sources to update attributes. Attributes retain values from authenticated sources such as ETL or Channel: Server (/authevent API) over lower priority sources, such as the web.

Attribute updates following an order of priority to determine which value to retain.

- Authenticated source
    
    The ETL, Salesforce CRM integration, and channel Server in the authenticated Event API (/authevent endpoint) are prioritized over unauthenticated sources such as web, mobile, and non server-side events.
    
    - An attribute value sent in using an unauthenticated channel won’t overwrite the value set by a trusted channel. For example, an attribute value from ETL won’t be overwritten by an update from the web, even if the web attribute update has a more recent timestamp.
    - Trusted channels can overwrite each other. The timestamp is used to determine which attribute is kept when deciding between two values that are both from authenticated channels. For example, an attribute value set via Channel: Server can get overwritten by an attribute value provided by ETL (if the timestamp is more recent on the ETL attribute update).
- Unauthenticated Sources
    
    Unauthenticated sources are prioritized behind authenticated sources and won’t update an attribute that has been set by an authenticated source. The timestamp of the update determines the priority for all other sources, such as web, mobile, and non-server-side event API updates.

#### See Also

- [Create an Account Profile Attribute](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_account_profile_attributes_create.htm&release=264.0.0&type=5 "Account profile attributes can collect data you can use in segmentation, reporting, or with integrated third-party systems. For example, if you create a form in Personalization, you can assign each field to an existing attribute. Depending on the configuration of your dataset, the attributes can either collect the data for reporting, or can write it to a third-party integrated system.")
- [Create a User Profile Attribute](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_user_profile_attributes_create.htm&release=264.0.0&type=5 "User profile attributes can collect data you can use in segmentation, reporting, or with integrated third-party systems. For example, if you create a form in Personalization, you can assign each field to an existing attribute. Depending on the configuration of your dataset, the attributes can either collect the data for reporting, or can write it to a third-party integrated system.")