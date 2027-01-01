---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17fc3aac3e7e6c3c7d042e0ff189b81bdd7d7392711a1bec197a284ff5c36b65
title: Update Session Settings for the Insurance Installation in Government Cloud Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_update_session_settings_for_vlocity_insurance_and_vlocity_health_installation_in_government_cloud_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_update_session_settings_for_vlocity_insurance_and_vlocity_health_installation_in_government_cloud_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9397728acfcc6ff048309898570620e528a5d8326ac3d250a89795749135004
description: To automatically add core picklist values to your Government Cloud org using the Installation Assistant, you must disable the Lock sessions to the IP address from which they originated setting.
products:
  - Insurance
release: "264"
---
# Update Session Settings for the Insurance Installation in Government Cloud Orgs

To automatically add core picklist values to your Government Cloud org using the Installation Assistant, you must disable the **Lock sessions to the IP address from which they originated** setting.

1. From Setup, enter Session Settings in the Quick Find box, then select **Session Settings**.
2. Deselect **Lock sessions to the IP address from which they originated**.
    
    ![The Session Settings UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/session_settings.png)
3. Click **Save**.