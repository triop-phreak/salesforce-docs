---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eb36cfb25a90e1869232dd33c651b7e3e55b247e83e2fbca7a62e77577c9818
title: Present Content to Your Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_presentation_player.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_presentation_player.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47ccc9cfe74ff457bc01984846fbdc2bf2720e40b915645359f668b975ec9d79
description: Present slides, PDFs, embedded videos, and dynamic content to enhance your interactions with healthcare professionals (HCPs). In the presentation player, leverage engagement tools, capture feedback and survey responses, add participants, and send follow-up emails for more effective HCP interactions. Content tracking offers detailed insights into the content presented and the feedback from HCPs.
products:
  - Life Sciences
release: "264"
---
# Present Content to Your Customers

Present slides, PDFs, embedded videos, and dynamic content to enhance your interactions with healthcare professionals (HCPs). In the presentation player, leverage engagement tools, capture feedback and survey responses, add participants, and send follow-up emails for more effective HCP interactions. Content tracking offers detailed insights into the content presented and the feedback from HCPs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The presentation player requires a modern internet browser with access to IndexedDB. IndexedDB is enabled by default on modern browsers but can be limited or disabled by corporate network settings.

The options that are available in the presentation player depend on your platform, your admin’s configuration, and your permissions.

When you start a presentation, the player opens to the presentation’s first page or to the page where you last left off. In the presentation player window, you can interact with some content on the page depending on your admin’s configuration. For example, play an embedded video, or use links within the slide to go to other pages.

## Open the Presentation Player Menu

You access the presentation tools from the player menu. To open the presentation player menu, use the arrow icon on the top-left or bottom-left corner of the page.

If you don’t see an icon, use one of these gestures to open the menu in the Life Sciences Cloud mobile app.

- Swipe down
- Swipe up

Or, use one of these options to open the menu in the Life Sciences Cloud mobile app or on the desktop site.

- Tap or click the top of the page
- Tap or click the bottom of the page

## Navigate and Add Presentations

When you open the player menu, the Pages tab shows the thumbnails and page names for each page. Select and add other presentations from the content library in the Presentations, Favorites, and Pages tabs, or by using the Presentations icon on the desktop site.

Apply filters to quickly find the presentation you want, or see the presentations that are recommended for that account and territory. If a product is restricted for an account that’s added to the presentation session, you can’t see or select presentations associated with the restricted product.

## Present Mandatory Pages

Some presentations include mandatory pages. Required pages are denoted with an asterisk, and you must present them to continue the presentation or to create a visit. If you try to close or switch presentations before you share required content, the presentation player shows you a message and highlights mandatory pages.

## Capture Feedback and Rate Content

To record positive or negative HCP feedback at the page or presentation level, turn on Rate Content. Capturing reactions helps you customize content for future engagements. Depending on your admin’s configuration, you can rate content in these ways.

- Use the thumbs up and thumbs down icons for each page or presentation in the player menu. You can use these icons to capture feedback without opening the page or the presentation.
- In the presentation player window, tap or click each page to capture feedback without opening the player menu. To capture positive feedback, tap or click on the top of the page. To capture negative feedback, tap or click on the bottom of the page. A flash on the page indicates that your feedback was captured.

## Use Drawing Tools and the Laser Pointer

To open the drawing tools menu to highlight or annotate content on the slides, use the paintbrush icon. From the drawing tools menu:

- Drag the drawing tools menu to another location on the screen.
- Select the laser pointer to highlight content.
- Select the pen and the pen color to annotate on the page.
- Undo or clear what you’ve drawn on the page.
- Close or open the drawing tools menu.

Drawing tools aren’t available when a presentation is locked. When you use drawing tools, you can navigate slides but you can’t interact with the slide content in other ways, such as clicking links or playing embedded videos.

## Lock Presentations on Your iPad

To lock a presentation when you hand your iPad over to HCPs during a face-to-face visit and prevent them from accessing other parts of the app, use the lock icon. To unlock the presentation, select the Lock button again, and enter your PIN code or use Face ID.

Some presentations are locked by default when the presentation starts. When presentations are locked, other options in the player menu aren’t available.

## Pause Tracking

The pause icon stops tracking metrics for a presentation session during a training session or when you want to preview content without recording an interaction. When tracking is paused, you see a reminder each time you go to a new page or presentation.

For some presentations, session tracking is paused by default when the presentation starts. To start or resume tracking metrics, use the play icon.

When tracking is paused, in-content interactions captured by the `trackInteraction` function aren't recorded.

For information about the captured metrics, see [Presentation Metrics](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_metrics.htm&release=264.0.0&type=5 "When sales reps deliver presentations, metrics are tracked during the interaction so that you can get detailed insights into usage and performance. Engagement data is captured in presentation click stream entry records. To analyze engagement and improve presentation strategy, build custom reports and dashboards by using presentation click stream entry data.").

## Add Attendees

To add HCPs as attendees so that you can capture interactions with multiple stakeholders in real time, use the account icon. The first account that you select is the main account, and others are participants. If a product that's associated with the presentation is restricted for an account, you can't add the account as an attendee.

## Add and Update Visits

To create a visit or to return to the Visit Engagement page during a presentation, use the Visit button. On the Visit Engagement page, you can:

- Update the visit information
- View presentation metrics, including the presentations and pages viewed, and the time spent on each page
- View and update the shared products and messages and capture the HCP’s sentiment
- Add discussions or next visit objectives
- Return to the presentation player by using the Return to Presentation link at the top of the page
- Save changes to the visit
- Submit the visit

You can’t open visits when you preview a presentation.

## Share Presentations

To send the presentation to the HCP during or after a visit, use the email icon and select an email template. The presentation is added to the email as an attachment or as a link in the email content, and the accounts that are added to the presentation become email recipients. Sharing a presentation as an email attachment is supported only in the Life Sciences Cloud mobile app.

You can’t email a custom presentation that contains pages that aren’t approved for email distribution. To share the custom presentation by email, remove any restricted pages.

See [Customize and Send Emails](https://help.salesforce.com/s/articleView?id=ind.lsc_email_customize_send.htm&release=264.0.0&type=5 "Send emails to healthcare professionals (HCPs) and healthcare organizations (HCOs) from any point in your workflow. Easily select an email template from a preapproved list, add relevant attachments, and use fragments to personalize the email content for your audience. Track key performance metrics such as opens and clicks so you can monitor and optimize email campaigns.").

## Respond to Surveys for Accounts

Capture responses to account-specific surveys on behalf of the HCP. Use the account icon to see attendees, and then from the account's quick actions, select **Survey**. You can also use the quick action in the presentation player menu to respond to a survey for the main account.

If needed, close a survey and resume it later. Responses are saved automatically and associated with the relevant account.

## Create Medical Inquiries

Create medical inquiries directly from the presentation player. Use the account icon to see attendees, and then from the account's quick actions, select **Inquiry**. You can also use the quick action in the presentation player menu to start an inquiry for the main account.

## Capture Reactions to Product Messages

Depending on the presentation HTML file's configuration, capture the HCP’s sentiment and reaction to products messages directly on each presentation page. The reactions that you capture are saved on the related provider visit detailing product message records.

## Capture Page-Level Survey Responses

Depending on the presentation HTML file's configuration, capture responses to surveys that are embedded in presentation pages.

## Cancel Presentations

To end the presentation without capturing metrics or saving presentation data to associated visits or accounts, use the Cancel button.

## End Presentations

To end a presentation, use the Visit button to return to the visit and save it or submit it. Ending the presentation saves presentation metrics and data to associated visits or accounts.

#### See Also

- [Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_presentations.htm&release=264.0.0&type=5 "Streamline content management so that field users can deliver tailored presentations to healthcare professionals (HCPs) during face-to-face and remote interactions. Create and manage effective presentations that use the most current materials. Give users access to the right content at the right time by using activation dates and linking presentations to specific products, messages, and territories. Use feedback and engagement metrics from every interaction to improve marketing strategies and make content more relevant.")