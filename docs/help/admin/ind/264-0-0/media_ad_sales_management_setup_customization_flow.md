---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f4f36c3ee3eae5ce41f11a254cc05834696583886f4d8ee487834d5c1f491ec
title: Media Plan Customizations with Salesforce Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89c814f6914dcee484796c525dc464cf7cc5d8974f17b7d059af82b51ff7cbfa
description: "Admins can configure flows to design tasks that are unique to the company's workflow for managing additions and changes to media plans. Admins can configure flows for two scenarios: to execute processes before additions or changes to media plans are saved and to execute processes before additions or changes to media plans are saved. For example, admins can create a flow that ensures that the discounts offered on an ad placement aren't beyond the preapproved threshholds. Also, admins can create a flow that informs the media planners or sales reps about the possible next steps after their changes are saved."
products:
  - Media
release: "264"
---
# Media Plan Customizations with Salesforce Flows

Admins can configure flows to design tasks that are unique to the company's workflow for managing additions and changes to media plans. Admins can configure flows for two scenarios: to execute processes before additions or changes to media plans are saved and to execute processes before additions or changes to media plans are saved. For example, admins can create a flow that ensures that the discounts offered on an ad placement aren't beyond the preapproved threshholds. Also, admins can create a flow that informs the media planners or sales reps about the possible next steps after their changes are saved.

- **[Design of Flows Run Before Saving Ad Placement Configuration in Media Plan](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_flow_presave.htm&release=264.0.0&type=5)**  
    Admins can configure any type of flow to execute a business process when media planners and sales reps make changes to the configuration of ad placements in media plans and try to save their changes. If the requirement is to run a process that's actionable on media planners or sales reps, admins can configure a screen flow or an autolaunched flow. If the business process has to run behind-the-scenes and doesn't require an immediate action from media planners or sales reps, configure a scheduled flow.
- **[Design of Flows Run After Saving Ad Placement Configuration in Media Plan](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_flow_postsave.htm&release=264.0.0&type=5)**  
    Admins can configure any type of flow to execute a business process after the changes that media planners and sales reps make to the configuration of an ad placement in a media plan are saved. If the requirement is to configure a flow that informs them about the next steps, admins can configure a screen flow or an autolaunched flow. If the business process has to run behind-the-scenes and doesn't require an immediate action from media planners or sales reps, configure a scheduled flow.