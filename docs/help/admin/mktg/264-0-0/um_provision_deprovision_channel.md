---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53ff9ebe30b4aa741afee25ac1f6468e70d96aca00f9f01276db1b07933ffbd5
title: Inactive Unified Messaging Channels and Deprovisioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_provision_deprovision_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_provision_deprovision_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d971f0d6f0d53a16fc2877bd64ef489008671597a424a684ab18af7c1a9f3b21
description: Your Unified Messaging channel becomes inactive if your Salesforce Message Credits contract for that channel expires, you cancel your Salesforce contract, your contract no longer includes Data 360, or you inactivate your Data 360 instance. When your channel is inactive, you can still review the configuration and tracking information, but all send activities cease immediately. To reactivate your channel, contact your Salesforce account executive.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Inactive Unified Messaging Channels and Deprovisioning

Your Unified Messaging channel becomes inactive if your Salesforce Message Credits contract for that channel expires, you cancel your Salesforce contract, your contract no longer includes Data 360, or you inactivate your Data 360 instance. When your channel is inactive, you can still review the configuration and tracking information, but all send activities cease immediately. To reactivate your channel, contact your Salesforce account executive.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for Email and SMS is available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for WhatsApp is available in: <span><strong class="uicontrol">Enterprise</strong>&nbsp;and&nbsp;<strong class="uicontrol">Unlimited</strong> Editions for Marketing Cloud Engagement <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

After an account is inactive for 30 days due to an expired Salesforce Message Credits contract or 120 days because of an expired Salesforce or Data 360 contract, the channel is deprovisioned. The channel data is queued for deletion, but your engagement data and billing and usage information remain as long as you maintain an active Data 360 contract. All channel services (such as DKIM key retirement for email) are fully deprovisioned at this time.

If not renewed, SMS codes also become inactive but remain under Salesforce management for 30 days. After 30 days, all customer data (including operational and setup data and any applicable keywords) is queued for deletion, and Salesforce stops maintaining the SMS code.

If your Data 360 instance is deleted, Unified Messaging no longer works. Creating a new Data 360 tenant will not automatically restore Unified Messaging. To create the Data 360 tenant and restore Unified Messaging, contact Salesforce Customer Support.