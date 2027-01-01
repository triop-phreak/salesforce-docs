---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b74cad4b7c8bc4e5faaaf2620edee1e82d254b56c11a124348a84bff7cb5d1b2
title: Customize Video Call Recording Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_video_recording.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_video_recording.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30525e002760af0b4eb69b364a0d4c32c0177ccb6e7e2a73b43f4323bfad754f
description: By default, Momentum uses your connected account’s video platform and Momentum Notetaker. Momentum Notetaker is available as a backup to record and transcribe meetings. Create a custom consent message that attendees see when they join a recorded meeting, and customize Notetaker's appearance. These settings apply to all Momentum configurations.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Customize Video Call Recording Options

By default, Momentum uses your connected account’s video platform and Momentum Notetaker. Momentum Notetaker is available as a backup to record and transcribe meetings. Create a custom consent message that attendees see when they join a recorded meeting, and customize Notetaker's appearance. These settings apply to all Momentum configurations.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important If **Don’t Capture Calls** is selected in the video provider option in your default configuration, you can’t record video calls or use Notetaker. Momentum only syncs events and captures email.

When you use Notetaker, it automatically joins scheduled calls for your users and records the session. The recording and transcript appears on the Video Call record home of the event owner and in the Momentum Call Library.

1. From the gear icon, select **Salesforce Go**.
2. On the Salesforce Go Home page, search for and select **Momentum**.
3. Go to the Unlock Advanced Functionality section.
4. For Configure Momentum Notetaker Consent Page, click **Manage** to enable and configure the consent page for Momentum Notetaker.
5. For Customize Momentum Notetaker, click **Manage** to give your Notetaker a unique name and avatar.
6. For Choose Default Recording Method, select how you want to record calls for your organization.

![Notetaker settings under the Advanced Functionality section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_notetaker_profile_all_settings.png)

If Notetaker doesn’t automatically join a meeting, users can manually add it to a meeting from the Momentum Upcoming Calls page, even when the default recording method is Native Integration without Momentum Notetaker.

## Configure the Momentum Notetaker Consent Page

If you enable consent for Momentum Notetaker, you can customize the company logo and consent message that appears.

For the company logo, we recommend the following guidelines:

- The image should be in JPEG format.
- The image should be 16:9 and the recommended resolution is 1280x720.
- The maximum size is 1.3MB, though we recommend attaching a smaller image if possible.

When you turn on Notetaker consent, each meeting invitee receives a consent link before the call starts. If all invitees accept and consent to recording, Notetaker joins the call. If one invitee doesn’t accept, Notetaker can’t join. The meeting host is notified via email that the meeting isn’t recorded or transcribed.

An external meeting host doesn’t get a consent link. When the meeting is scheduled by an external host, Momentum assumes that the external party is responsible for managing legal responsibilities and data storage of the recording. A consent link might not be sent to ad hoc, unscheduled meeting attendees.

When a calendar event is updated within 15 minutes of the scheduled meeting start, invitees might not receive a consent link.

## Customize Momentum Notetaker's Name and Profile Image

Add a display name and image to customize how Notetaker appears when joining a call.

Select a display name, such as \[Company name\] Notetaker, that appears in calls.

Follow these guidelines for the profile image.

- The image should be in JPEG format.
- The image should be 16:9 and the recommended resolution is 1280x720.
- The maximum size is 1.3 MB, though we recommend attaching a smaller image if possible.
- Export the image at high quality.
- Use solid colors, minimal gradients, and bold fonts if your image includes text.
- Design the image at 2560x1440 and downscale it to 1280x720 if you can.

## Choose the Default Recording Method

Select how video calls are recorded for your organization.

Select how calls are recorded for your organization. We recommend selecting Native integration with Momentum Notetaker to ensure your relevant calls are captured.

- Native integration with Momentum Notetaker
- Native integration without Momentum Notetaker
- Momentum Notetaker only