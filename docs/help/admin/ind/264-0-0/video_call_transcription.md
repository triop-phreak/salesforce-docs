---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f13bb6ca3b7b389d91ba532d55c8ddf3efdc2743163f887cac68852a75b24ed8
title: Enable Transcription of Virtual Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/video_call_transcription.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.video_call_transcription.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caf9bfcdfeaf2424ead201580f289d2165f24b4f7b4ed6216a29727658b6d7f0
description: Virtual Calls use Amazon Transcribe or Amazon Transcribe Medical to provide real-time audio transcriptions. These text captions can be displayed in the video interface to improve accessibility.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Transcription of Virtual Calls

Virtual Calls use Amazon Transcribe or Amazon Transcribe Medical to provide real-time audio transcriptions. These text captions can be displayed in the video interface to improve accessibility.

This feature requires Amazon Transcribe, an AWS service that converts speech-to-text for many languages. Visit the [Amazon Transcribe](https://aws.amazon.com/transcribe/) website for information and pricing. You pay-as-you-go based on the seconds of audio transcribed per month. Amazon Transcribe Medical, which accurately translates medical speech, is also supported, but only for US English.

1. From Setup, in the Quick Find box, enter Video, and then select **Video Call Configuration**.
2. Click **New Video Call Configuration** or **Edit** next to an existing configuration.
3. Skip the Storage Bucket Name field, it is currently not used.
4. Choose the Speech Analysis Service type.
    
    Transcribe Medical currently is only supported for US English.
5. Save your changes.

During the video call, click the transcription icon to see real-time text-to-speech transcription at the bottom of the video interface.