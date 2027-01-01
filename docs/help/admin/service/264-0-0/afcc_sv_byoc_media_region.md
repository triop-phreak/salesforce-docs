---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55f7fad1a2b478928badb38d700c24a91eb49e2ccdce3985c1df140451a381bd
title: Media Region Coverage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_byoc_media_region.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_byoc_media_region.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fb5d224abbf1ffcd3152fd73221658632c8e5864818c3380cb4a1bcd4ab447c
description: When you configure a trunk, the media region you choose determines which Salesforce Voice Point of Presence (VPOP) your trunk uses. A VPOP is basically the gateway where your call signals and audio pass through Salesforce's network. Select the media region closest to your carrier's infrastructure to reduce delay and improve call quality.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Media Region Coverage

When you configure a trunk, the media region you choose determines which Salesforce Voice Point of Presence (VPOP) your trunk uses. A VPOP is basically the gateway where your call signals and audio pass through Salesforce's network. Select the media region closest to your carrier's infrastructure to reduce delay and improve call quality.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Every VPOP comes with a failover VPOP for reliability. Your calls always go through the main VPOP for your chosen region. If that main VPOP goes down, calls automatically switch to the failover VPOP so your service stays up. When the main VPOP comes back online, calls switch back to it.

  
| Media Region | FQDN | Failover Behavior |
| --- | --- | --- |
| US West 2/ East 1 - PDX/IAD | byoc.us.salesforce-ccaas.com | Both VPOPs are deployed in an active-active mode and traffic is load balanced between them. If either VPOP goes down, the other VPOP handles the entire traffic. |
| EU Central 1/West 2 - FRA/LHR | byoc.fra.salesforce-ccaas.com | Both VPOPs are deployed in Active-Passive mode. FRA is the active VPOP handling all the traffic. If EU Central 1 - FRA goes down, EU West 2 - LHR serves as the standby VPOP. |
| EU West 2/Central 1 - LHR/FRA | byoc.lhr.salesforce-ccaas.com | Both VPOPs are deployed in an Active-Passive mode. EU West 2 - LHR is the active VPOP handling all the traffic. If EU West 2 - LHR goes down, EU Central 1 - FRA serves as the standby VPOP. |
| AP Southeast 2 - SYD | byoc01.syd.salesforce-ccaas.com | If AP Southeast 2 - SYD goes down, calls are impacted till it is restored. |