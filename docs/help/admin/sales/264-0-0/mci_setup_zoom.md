---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93443551d259e48e72a528e51661a1a512e002b87ea842cac275d190d919be9c
title: Configure Zoom Settings for Video Recording with Momentum
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_setup_zoom.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_setup_zoom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e2d4e0930c4cd952de4a2a07a4968402f846fa6f807b9afad9c0ebcef06bd3e
description: If you use Zoom, configure the account settings that allow Momentum to record and allow Notetaker to join and record Zoom meetings. You must configure these settings before using Zoom with Momentum.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Configure Zoom Settings for Video Recording with Momentum

If you use Zoom, configure the account settings that allow Momentum to record and allow Notetaker to join and record Zoom meetings. You must configure these settings before using Zoom with Momentum.

You must have Zoom admin access or work with your Zoom admin to customize these settings. Apply the settings for the account, then set host controls on each meeting that Momentum records. You need Zoom admin access to install the Salesforce for Zoom app.

With global authorization, the Salesforce admin connects Zoom to Momentum and manages the connection on behalf of all Momentum users. Zoom global authorization is available with both Microsoft 365 and Google Workspace, regardless of the authorization type. We recommend that the admin connect with a Zoom integration user who’s assigned the Admin role in Zoom, so the connection stays active no matter which Salesforce admin manages it. Momentum supports only one Zoom user per org. If you have more than one org, use a unique Zoom integration user in each org, including in a sandbox org. If you connect a Zoom user that’s already connected in another org, the new connection replaces the existing one, and the original org stops receiving Zoom recordings and transcripts.

1. In Zoom, make sure end-to-end encryption is turned off and use enhanced encryption. End-to-end encryption turns off cloud recording and transcription and can block web and Momentum Notetaker access.
2. Enable Cloud recording and Audio transcript features so that meetings and their transcripts are available to Salesforce. After you enable these features in Zoom, it might take a few days before transcripts are available in Salesforce.
3. Turn off Waiting Room and Require authentication to join so Momentum Notetaker can join meetings.
4. Set the Meeting SDK allow list, blocked domains, and country or region restrictions so Momentum Notetaker can join.
5. (Optional) Select **Go to Zoom Marketplace** and install the Salesforce for Zoom app.
    
    In Zoom Marketplace, if the **Install** button is disabled, and the page has a toggle titled **Approve install of this app**, then the Zoom admin must still approve the app.
    
    In Zoom Marketplace, if the **Visit Site to Install** button is enabled, then the app has already been approved for installation.

## Account, Group, and User Settings

We recommended these values for automatic recording and for Notetaker, but you can configure different settings depending on your recording preferences. Turn on Cloud recording and Create audio transcript. Turn off End-to-end encryption and use enhanced encryption instead. Set waiting room, authentication, allow lists, domains, and region controls so Notetaker can join.

  
| Zoom Setting | Recommended setting | momentum impact |
| --- | --- | --- |
| Cloud recording | On | Native recording can't run with this setting off. |
| Create audio transcript | On | Required for transcript-driven native ingestion. |
| End-to-end encryption | Off, use enhanced encryption | Turns off cloud recording and transcription. Can block web and Notetaker access. |
| Waiting Room | Off | Notetaker waits until a host or co-host admits it if enabled. |
| Require authentication to join | Off | Notetaker is rejected without valid Zoom authentication. |
| Meeting SDK application allow/block list | Allow the approved Notetaker application | Can block the Notetaker SDK application. |
| Block domains from joining | Permit the Notetaker identity and domain | Can reject the Notetaker identity or domain. |
| Country/region restrictions | Off or allow the Notetaker region | Can reject Notetaker if it originates outside permitted regions. |