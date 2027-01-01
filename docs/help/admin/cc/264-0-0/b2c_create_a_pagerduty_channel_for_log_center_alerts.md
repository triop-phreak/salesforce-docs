---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 954dbb67ad1227581267c9515cc39b25aa8824c9b9550deeb1c3a31d76a94df8
title: Create a PagerDuty Channel for Log Center Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_a_pagerduty_channel_for_log_center_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_pagerduty_channel_for_log_center_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4551cc2bc08b9381a8f7d5129d9f54815e8a816640d77b543b5bcad621f135e4
description: For on-call escalation and incident management, set up PagerDuty notifications in B2C Commerce. When you route Log Center notifications in B2C Commerce to PagerDuty, the alert's state lifecycle is mapped to a specific PagerDuty action and severity. Each alert monitor uses a unique deduplication key, so repeated triggers update the existing open incident instead of creating duplicate incidents.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a PagerDuty Channel for Log Center Alerts

For on-call escalation and incident management, set up PagerDuty notifications in B2C Commerce. When you route Log Center notifications in B2C Commerce to PagerDuty, the alert's state lifecycle is mapped to a specific PagerDuty action and severity. Each alert monitor uses a unique deduplication key, so repeated triggers update the existing open incident instead of creating duplicate incidents.

1. Set up PagerDuty.
    
    1. From Services, select your target service.
    
    1. Select **Integrations**
    
    1. Add **Events API v2**.
    
    1. Copy the integration key.
2. In the Log Center, create a notification channel.
    1. On the Alerts tab, go to **Notification Channel Configurations**.
3. Click **Create Configuration**.
4. For Type, select **PagerDuty**.
5. Select at least one realm that can use the channel.
    
    A notification channel must be assigned to at least one realm. The selected realms control where you can use the channel. Admin and support roles control who can configure or manage it.
6. Enter your routing key.
    
    The PagerDuty endpoint is configured automatically.
7. Click **Save Configuration**.