---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed2e8c3ad91ea49cff525950c7f5a5bfcdeb804adf0d8b9a00d909ce991ab0ef
title: Supported Inbound Message Formats for RCS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_supported_inbound_formats.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_supported_inbound_formats.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f8f63c6dd2d52e6f1a78e79c306f9d3cab1c84e557f6edfddff27f02612935e
description: Review the message formats that customers can send to your support reps and Agentforce agents through RCS.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Supported Inbound Message Formats for RCS

Review the message formats that customers can send to your support reps and Agentforce agents through RCS.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with the Digital Engagement add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

 
| Format | Constraints |
| --- | --- |
| Plain text | Up to 3,072 characters |
| URLs | Up to 2,048 characters; renders as formatted link without site preview |
| Files (documents, images, video, audio) | Up to 100 MB per file; images render inline; documents render without inline preview |
| Suggested replies | Renders like existing messaging components (for example, list picker); customer response renders as text |
| Deep links (Open URL) | Renders as formatted URL with preview |
| Deep links (Dial Phone) | Opens native dialer with pre-filled E.164 number |