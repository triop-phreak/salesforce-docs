---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cea6e46af0a1cc486445e55b029c156a0c08714272337cdde1352a7beda84d20
title: Unblock Network Ports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_push_display_unblock_ports.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_push_display_unblock_ports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 807892592c0f76b6204fe37f673f69b7538ea3ce50a319a5fb73bfd461976663
products:
  - Marketing Cloud Engagement
---
# Unblock Network Ports

Testing your app while connected to a corporate network can prevent your test device from receiving messages, especially if your firewall blocks certain ports. Unblock these TCP ports to ensure that your test device can reach the APNs servers.

| TCP Port | Description                                                                                                          |
| -------- | -------------------------------------------------------------------------------------------------------------------- |
| 5223     | Used by devices to communicate to the APNs servers                                                                   |
| 2195     | Used to send notifications to the APNs servers                                                                       |
| 2196     | Used by the APNs feedback service                                                                                    |
| 443      | Used as a fallback service for Wi-Fi devices when those devices can’t communicate with the APNs service on port 5223 |
