---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44fd4336634d88f2f2dc4504aee80e83c10f1eb6ed9bdcb275932a9893b7ba16
title: WhatsApp Media Attachments in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_whatsapp_media_attachments.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_media_attachments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 777c63ee4de535cdad23126ab4a16f9a75dad8ea73f4a7d0bfc1ac5600ea503b
description: To send a media message with WhatsApp, attach a media file in the message header. The recipient can open and save the attachment independently of the WhatsApp message. For all message types, you can include an image, document, or video file. You can include an audio file only with a session message.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# WhatsApp Media Attachments in Marketing Cloud Engagement

To send a media message with WhatsApp, attach a media file in the message header. The recipient can open and save the attachment independently of the WhatsApp message. For all message types, you can include an image, document, or video file. You can include an audio file only with a session message.

## Where to Store Your Media Files

You can attach files to your template and session messages from these locations.

- A publicly accessible URL
- Content Builder in your Marketing Cloud Engagement account (see [Upload Files](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_upload_files.htm&language=en_US))

To attach a file from a separate website, include the full URL of the website. The website must be publicly accessible. To upload a file from Content Builder, review [Upload Files.](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_upload_files.htm&language=en_US) If the files aren’t available at send time, you receive an error.

## File Size Limits

Depending on from where you attach your media files, different file formats and sizes are supported. Files larger than the maximum size aren’t sent.

   
| Media Type | File Format Supported | URL Maximum File Size | Content Builder Maximum File Size |
| --- | --- | --- | --- |
| Image | JPG or PNG | 5 MB | 5 MB |
| Document | PDF | 100 MB | 5 MB |
| Video | MP4 | 16 MB | 5 MB |
| Audio (available only for session messages) | MP4 | 16 MB | 5 MB |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)

Important Audio files must be in the Opus audio codec format.

If you use a public media URL for audio, make sure that you meet these requirements.

- The link was created using a file transfer protocol (FTP) or secure file transfer protocol (SFTP).
- The media file has audio multipurpose internet mail extensions (MIME) types.

## File Security

The WhatsApp server can only access publicly accessible URLs. Therefore, when using a media type that could contain a subscriber’s personal information, send only password-protected PDF links.

Files attached from your FTP site or an external URL aren’t scanned for viruses, so make sure that the file has no security issues.

#### See Also

- [External site: Meta Media](https://developers.facebook.com/docs/whatsapp/cloud-api/reference/media)
- [Upload Files](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_upload_files.htm&language=en_US)
- Upload Files