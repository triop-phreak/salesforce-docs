---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6378a394485a42ebb9fc99d4908aa5ca0011a8c73b35d117301ef6549489895
title: How Do Not Track and Do Not Track Opens Work in Email Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_how_do_not_track_and_do_not_track_opens_work_in_email_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_how_do_not_track_and_do_not_track_opens_work_in_email_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e05468358b30056872b0da23c7e1fa5665f2ef30557b03d9724189f9a241dd9e
description: Do Not Track Opens turns off only email open tracking for a subscriber and continues tracking their clicks. Do Not Track turns off both opens and clicks.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# How Do Not Track and Do Not Track Opens Work in Email Studio

Do Not Track Opens turns off only email open tracking for a subscriber and continues tracking their clicks. Do Not Track turns off both opens and clicks.

## Do Not Track and Do Not Track Opens at a Glance

The table shows how each attribute affects open tracking, click tracking, and Profile Center.

Attributes   
| Setting | Do Not Track | Do Not Track Opens |
| --- | --- | --- |
| Attribute name | DoNotTrack | DoNotTrackOpens |
| Open tracking | Off | Off (when the feature is enabled for the account) |
| Click tracking | Off | On |
| Values that turn tracking off | True (any capitalization) | True (any capitalization) |
| Shown in Profile Center | Yes | Yes, when the feature is enabled and the Boolean DoNotTrackOpens attribute is visible and editable |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note If a subscriber has both preferences set to **True**, Do Not Track takes priority, and the system doesn't track opens or clicks.

If the same attribute has values in more than one place, the system uses the send’s own values first. Then considers the sendable data extension column, and then the profile attribute. A data extension value of **False** overrides a profile value of **True**.

## What Do Not Track Opens Changes in Your Emails

When the Do Not Track Opens value is True, Marketing Cloud Engagement removes the open-tracking pixel from that subscriber's email. Links are still tracked for click tracking, so clicks appear in your tracking data as usual.

Marketing Cloud Engagement removes the pixel from these parts of the email.

- The open-tracking image added by a data management platform (DMP) integration
- The HTML and AMP versions of the email
- The View as web page version of the email

Do Not Track Opens applies to all Email Studio send types, including user-initiated sends to lists and data extensions, triggered sends, Journey Builder email activities, test sends, and A/B tests.

Because no open is recorded, Email Studio tracking reports list these subscribers under Did Not Open. Journey Builder also treats them as nonopeners in engagement splits and other activities that depend on opens.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_example.png)

Example

Lyn sends a monthly newsletter from a sendable data extension. Their account has Do Not Track Opens enabled. The data extension includes the DoNotTrack and DoNotTrackOpensattributes. Lyn sets the attributes for two subscribers before sending.

For Ana, Lyn sets DoNotTrack to True. Email Studio doesn't track Ana's opens or clicks. It saves the DoNotTrack value to Ana's subscriber properties.

For Ben, Lyn sets DoNotTrackOpens to True. Email Studio doesn't track Ben's opens, but it still tracks their clicks. It uses the DoNotTrackOpens value for this email send only and doesn't save it to Ben's subscriber properties.

#### See Also

- [Do Not Track Email Opens and Clicks](https://help.salesforce.com/s/articleView?id=mktg.mc_es_do_not_track_email_opens_and_clicks.htm&release=264.0.0&type=5 "At send time, in accounts without Do Not Track, Marketing Cloud Engagement tracking IDs are applied while rendering subscriber messages. The Do Not Track functionality adds a send-time check that honors a subscriber’s preference. For subscribers who don’t want to be tracked, the check suppresses Engagement tracking IDs from being applied to the rendered message. So, open and click events aren’t known.")