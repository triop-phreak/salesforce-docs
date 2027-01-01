---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f71327f7cc7fad3142f7395274a97c3d6d29994b395a482ac355a1b98799b90
title: Functional Subdomains in Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_functional_subdomains_in_unified_messaging.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_functional_subdomains_in_unified_messaging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3385ac7028faee85b8ea79b42710cf65d09263e8cdfa8b60097e94b68283e50
description: After you send an email, Email Service Providers (ESPs) and subscribers communicate back to the sender for scenarios, such as bounces, replies, or unsubscribes. To manage these inbound communications, Unified Messaging uses functional subdomains.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Functional Subdomains in Unified Messaging

After you send an email, Email Service Providers (ESPs) and subscribers communicate back to the sender for scenarios, such as bounces, replies, or unsubscribes. To manage these inbound communications, Unified Messaging uses functional subdomains.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

A functional subdomain is a prefix added to your authenticated sending domain that routes specific inbound mail types to the correct Salesforce-managed infrastructure.

  
| Inbound Use Case | Functional Subdomain (Prefix) | Purpose |
| --- | --- | --- |
| Reply handling | `reply` | Routes recipient replies to Salesforce’s reply-handling servers |
| Bounce handling | `bounce` | Receives asynchronous bounce notifications from Internet Service Providers (ISPs) |
| Unsubscribe handling | `leave` | Processes unsubscribe requests from recipients |

If your authenticated sending domain is marketing.yourcompany.com, Unified Messaging automatically handles these subdomains:

- `reply.marketing.yourcompany.com`
- `bounce.marketing.yourcompany.com`
- `leave.marketing.yourcompany.com`

To ensure these subdomains route correctly, create CNAME records in your DNS provider that map each functional subdomain to Salesforce-managed inbound mail servers.

#### See Also

- [Knowledge Article: Marketing Cloud Next Email Authenticated Domains Setup and DNS Tips](https://help.salesforce.com/s/articleView?id=001533984&type=1&language=en_US)