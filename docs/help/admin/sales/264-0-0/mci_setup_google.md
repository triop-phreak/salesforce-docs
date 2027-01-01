---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5bdf7fe709fbb5fb6aad545ff0cec83970795b0f4c85e16254a1aa7a346ab58
title: Configure Google Meet for Momentum Recording
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_setup_google.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_setup_google.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 702c75a09d528be1e0a166cf8e7c8d0a4ff56331b538d21f6a40a3e4d70f4e49
description: Set Google Workspace admin settings so Momentum can capture native recordings and admit Momentum Notetaker. Configure these settings before activating Momentum to set up your teams for success.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Configure Google Meet for Momentum Recording

Set Google Workspace admin settings so Momentum can capture native recordings and admit Momentum Notetaker. Configure these settings before activating Momentum to set up your teams for success.

Prerequisites:

- A supported Google Workspace edition
- Google Drive and Google Docs available to the meeting host
- Enough Google Drive storage for the recording and transcript
- The signed-in Notetaker account, or the Google Group that contains it, added to Trusted or Restricted Calendar invitations

Apply admin settings one time for the account, and then set host controls on each meeting that Momentum records.

We recommended these values for both native recording and Momentum Notetaker, but you might want to configure different settings depending on your recording path.

1. From Google Workspace settings, turn on Service status, Call Creation, Recording, and Meeting transcripts.
2. For native recording test accounts, turn on Automatic recording and Automatic transcription.
3. Set Domain, Joining, Access Type, Waiting Rooms, and Host management to match how Notetaker authenticates.
4. Use Open access and turn Waiting Rooms off for unattended, unauthenticated Notetaker sessions.
    
    Use Trusted or Restricted access for a signed-in Notetaker, and add that account or its Google Group to the Calendar invitation.

## Google Workspace Administrator Settings

A Google Workspace administrator sets these controls for the organization. Turn on Service status, Call Creation, Recording, and Meeting transcripts. Turn on Automatic recording and Automatic transcription for native test accounts. Set Domain, Joining, Access Type, Waiting Rooms, and Host management to match the Notetaker authentication model.

  
| Google Workspace Setting | Recommended setting | momentum impact |
| --- | --- | --- |
| Service status | On | Users can’t create or join meetings when this setting is off. |
| Call Creation | On | The organizer can’t create Meet meetings when this setting is off. |
| Recording | On | Native recording can’t run when this setting is off. |
| Meeting transcripts | On | Required for Meet-generated native transcripts. |
| Automatic recording | On | Starts native recording after an eligible host or co-host joins. |
| Automatic transcription | On | Generates the native transcript. |
| Domain | Permit the intended Notetaker identity | Controls who can join meetings created by the company. |
| Joining | Allow joining before the host | Controls host-first behavior and who requests admission. |
| Access Type | Open, or Trusted/Restricted for signed-in invited Notetaker | Sets the default Open, Trusted, or Restricted policy. |
| Waiting Rooms | Off | Holds Notetaker until someone admits it. |
| Host management | On, with the correct host or co-host present | Determines who can see and admit Notetaker. |