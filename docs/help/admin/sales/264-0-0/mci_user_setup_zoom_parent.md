---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2e877005c6a7f3246b32387f6f75f600c13be41c4d12c069ae8417e22cb4215
title: Set Up Zoom Meeting Controls for Momentum Recording
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_user_setup_zoom_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_user_setup_zoom_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26cf05c975ef594d48ba2791e593a0cb5a7f1d1dd09135d62af5df9fb4a55bb6
description: Set Zoom meeting controls so Momentum can capture native cloud recordings and admit Notetaker. Configure these settings to make sure your meetings are processed.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Zoom Meeting Controls for Momentum Recording

Set Zoom meeting controls so Momentum can capture native cloud recordings and admit Notetaker. Configure these settings to make sure your meetings are processed.

Apply meeting settings for video calls you want processed. For admin settings, see [Configure Zoom for Momentum Recording](https://help.salesforce.com/s/articleView?id=sales.mci_setup_zoom.htm&release=264.0.0&type=5 "If you use Zoom, configure the account settings that allow Momentum to record and allow Notetaker to join and record Zoom meetings. You must configure these settings before using Zoom with Momentum.").

These are the recommended values for use of both native cloud recording and Momentum Notetaker, but you may want to configure different settings depending on your recording path.

1. Turn on Allow participants to join before host. This allows Notetaker to join on time.
2. Include the meeting passcode in the invitation link, and turn off Registration required for baseline testing..
3. Set Audio Type to Telephone and Computer Audio, reserve a participant slot, and turn on browser joining unless the integration is SDK-only.
4. When the Notetaker permission flow is used, turn on External participants can request local recording.
5. Lock the meeting only after Notetaker has joined.

## Zoom Meeting Host Settings

Sets these controls on the individual meeting. Let Notetaker join before the host when it can arrive early. Put the passcode in the invitation link. Leave registration off for baseline tests, and don't lock the meeting until Notetaker has joined. Use Telephone and Computer Audio, keep a participant slot open, and turn on browser joining unless the integration is SDK-only.

  
| Zoom Setting | Recommended setting | momentum impact |
| --- | --- | --- |
| Allow participants to join before host | On | Affects when automatic cloud recording starts. When this setting is off, Notetaker can't enter before the host. |
| Meeting passcode | Include the passcode in the invitation link | Notetaker fails when the passcode is missing from the join URL. |
| Registration required | Off | A generic join URL can fail without registrant-specific access. |
| Lock meeting | Lock the meeting only after Notetaker has joined | Notetaker can't join a locked meeting. |
| Audio Type | Telephone and Computer Audio | Telephone-only or third-party audio can prevent capture. |
| External participants can request local recording | On when the Notetaker permission flow is used | Notetaker can join and stay in a non-recording state. |
| Meeting capacity | Reserve a participant slot | Notetaker can't join a full meeting. |
| Browser joining/web-client access | On, unless the integration is confirmed SDK-only. | Applies to web-based Notetaker paths. |