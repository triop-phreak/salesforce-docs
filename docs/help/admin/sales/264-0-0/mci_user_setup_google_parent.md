---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99336e15d186a332800784523fc099abbd5b7e053bee0c085ad43257b47b21fe
title: Set Up Google Meeting Controls for Momentum Recording
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_user_setup_google_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_user_setup_google_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6633f78c04928af5849c37470295999d22054247953b370752ba0cc1a06ef8f3
description: Set Google Meet meeting controls so Momentum can capture native cloud recordings and admit Notetaker. Configure these settings to make sure your meetings are processed.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Google Meeting Controls for Momentum Recording

Set Google Meet meeting controls so Momentum can capture native cloud recordings and admit Notetaker. Configure these settings to make sure your meetings are processed.

Apply meeting settings for video calls you want processed. For admin settings, see [Configure Google Meet for Momentum Recording](https://help.salesforce.com/s/articleView?id=sales.mci_setup_google.htm&release=264.0.0&type=5 "Set Google Workspace admin settings so Momentum can capture native recordings and admit Momentum Notetaker. Configure these settings before activating Momentum to set up your teams for success.").

These are the recommended values for use of both native cloud recording and Momentum Notetaker, but you may want to configure different settings depending on your recording path.

1. On the meeting, set Meeting access to match the Notetaker authentication model.
2. Turn on Anyone with the meeting link can ask to join.
3. Turn off Host must join before anyone else can join to allow Notetaker to join before the host.
4. For native recording, turn on Record the meeting and Transcribe the meeting, and keep an eligible host or co-host in the meeting.

## Google Meeting Host Settings

The meeting host sets these controls on the individual meeting. Match Meeting access to the Notetaker authentication model. Turn on Anyone with the meeting link can ask to join for Notetaker. Turn off Host must join before anyone else can join for Notetaker processing. Turn on Record the meeting and Transcribe the meeting for native recording.

  
| Google Meet Setting | Recommended setting | momentum impact |
| --- | --- | --- |
| Meeting access: Open, Trusted, or Restricted | Match the Notetaker authentication model | Determines whether Notetaker enters directly or requests admission. |
| Anyone with the meeting link can join | On | Unauthenticated and uninvited users, including Notetaker, are rejected when this setting is off. |
| Host must join before anyone else can join | Off | Notetaker can't enter before the host if this setting is on. |
| Record the meeting | On | Turns on automatic native recording for the meeting. |
| Transcribe the meeting | On | Turns on the native transcript for the meeting. |