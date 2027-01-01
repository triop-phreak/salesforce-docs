---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ad14b0fa36594e5e336a218c627e8f1cb67836158764bee15d283d3aa51ed79
title: Map Salesforce and Slack Users for Contribution Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_map_salesforce_and_slack_users_for_contribution_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_map_salesforce_and_slack_users_for_contribution_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 038ac267f6deb24d126257c3f12be4247e935670b3192644c832e39c31bf1de5
description: To ensure all swarm members are included in Contribution Analysis, map each Salesforce user to their corresponding Slack account. Contribution Analysis matches participants across platforms using this mapping. Any participant without a mapping is automatically skipped during analysis, even if a Swarm Member record exists.
products:
  - Service Cloud
release: "264"
---
# Map Salesforce and Slack Users for Contribution Tracking

To ensure all swarm members are included in Contribution Analysis, map each Salesforce user to their corresponding Slack account. Contribution Analysis matches participants across platforms using this mapping. Any participant without a mapping is automatically skipped during analysis, even if a Swarm Member record exists.

1. From Setup, in Quick Find, enter Slack, and then select **Manage Slack Connection**.
2. Click **User Mapping Lookup**.
3. In the Salesforce User field, enter the swarm member's name.
4. Check that a Slack user ID and email appear next to the Salesforce user.
    
    ![Slack user ID and email shown next to a Salesforce user in User Mapping Lookup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_map_salesforce_and_slack_users_for_contribution_tracking.png)
5. If no Slack user is listed, or it's incorrect, click **Clear User Mapping**.
    
    The user's mapping is updated the next time they log in with Slack.