---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 852086e7fb92391342b37cfbcb0c018ddf440f76347ac0b038c493d6d8336387
title: Troubleshoot Subscriptions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/online/en-gb/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30816903862e303d8d8fcdfb69f9f150f0af70542698bba15fc8c9f899ecab5b
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[Skip to main content](#main-content)

# Troubleshoot Subscriptions

## "The view snapshot in this email could not be properly rendered."

If you receive a subscription with this error message, there could be several reasons:

- **Missing credentials**: Some views are published with embedded credentials. You may receive the above error if the embedded credentials are now out-of-date, or if the view was republished without the embedded credentials.
- **Database temporarily down**: If the view has a live database connection and the database was temporarily down when the subscription was being generated, you might receive the above error.

## Can't see images in email

For images of content to display in a subscription email, users subscribed to views, in addition to View permissions, must also have Download Image/PDF permissions. For more information, see [Permissions](https://help.tableau.com/current/online/en-gb/permissions.htm#permissioncapabilities).

## Can’t see extensions or Pulse objects

In Tableau Cloud 2026.1 and later, you can download or subscribe to views that include extensions or Pulse dashboard objects. This functionality expanded in Tableau 2026.3 to include thumbnails for newly published workbooks, data alert emails and REST API driven image exports.

Beginning in Tableau Server 2026.3.1, this expanded export functionality is available for Tableau Server deployments to support static output generation for views containing extension zones. This update enables static output generation that accurately reflects extensions, web zones, data apps and image objects. Similar to Tableau Cloud, it supports user downloads, subscriptions, thumbnails, data-driven alerts and REST API outputs.

Under certain conditions, newly generated outputs might still render these web-based objects as blank if compatibility requirements are not met.

If your web objects are blank, check these compatibility requirements:

**Extension types:**

- **Tableau Cloud:** Only Tableau Trusted Extensions (available in the Tableau Exchange) and Pulse Dashboard Objects are supported. If the dashboard uses a Network-Enabled Extension, the object appears blank in the subscription image.
- **Tableau Server:** Pulse Dashboard Objects aren’t supported and appear blank. Network-Enabled Extensions, self-hosted or partner-hosted extensions, web page objects and web image objects are supported if Tableau Server can reach them. An object appears blank if your network policies or firewall settings block access to its content. Contact your server administrator to confirm access.

**Service availability (Tableau Server):** Extensions and web content in subscriptions are rendered by the Web Content Snapshot Service. If an administrator has disabled the service, these objects appear blank, because the subscription falls back to legacy image export. Contact your server administrator to confirm the service is enabled.

**Long-running views or extensions:** When complex Tableau views or web-rendered content take longer to load, the Web Content Snapshot Service might capture the image before rendering completes. This can lead to snapshot images that display a loading spinner or incomplete zones. To prevent this issue, optimise the view using standard performance troubleshooting practices to reduce load time.

**View state:** Subscriptions are rendered based on the published version of the view or a saved Custom View. Unsaved changes or selections don’t appear in the subscription email.

**Export File Format:** Extension and Pulse objects render only when subscriptions are delivered in image formats, and they are not currently supported in PDF attachments. Additionally, PNG is currently the only supported format for REST API exports that contain Extension zones; developers should refrain from specifying SVG format for these exports.

**Workbook saving:** Ensure the workbook is saved after adding a Viz Extension in Web Authoring so the subscription engine can access the new content. Similarly, if older published workbooks display blank thumbnails, republishing them manually refreshes their thumbnails in Tableau Cloud and Tableau Server.

## Can't subscribe

If you can see a view on Tableau Server and it has a subscription icon (![Subscribe icon.](/tableau/current/en-gb/online/en-gb/Img/subscribe_icon.png)) in the upper right corner, you can subscribe to it.

To subscribe to a view, the view you're subscribing to must either have embedded credentials for its data source or not rely on credentials at all. Examples of the latter include a workbook that connects to an extract that isn't being refreshed, or a workbook whose data is in a file that was included with the workbook at the time of publishing. Embedding credentials is a step that happens in Tableau Desktop (see the [Tableau Help](https://help.tableau.com/current/pro/desktop/en-gb/publishing_sharing_authentication.htm) for details).

## No subscription icon

It's possible to see a view but be unable to subscribe to it. This can happen :

- **The view uses a live database connection**: Views with live database connections, where you’re prompted for your database credentials when you first click the view, aren't available for subscription. A subscription includes a view (or workbook), data, and a schedule. To deliver the data required for the view, Tableau Server either needs embedded database credentials or data that doesn't require credentials. Where live database connections are concerned, Tableau Server doesn't have the credentials, only the individual users do. This is why you can only subscribe to views that either don’t require credentials or have them embedded.
- **A live database connection uses OAuth authentication**: A user may not be able to subscribe to the view if the OAuth credential isn’t embedded with the Live data source or saved with the user keychain, or if the OAuth refresh token has expired.

## Missing attachments

You can add a PDF attachment to your subscription if your administrator has it enabled. If the PDF attachment is missing from your subscription, it might be because the size of the PDF exceeds the email size limit. In Tableau Cloud, each site has a maximum email size of 2 MB. For details, see [Tableau Cloud Capacity](https://help.tableau.com/current/online/en-gb/to_site_capacity.htm).  

Starting in Tableau 2024.1, you can send emails with your own sending server, which allows you to send attachments with a maximum email size of 10 MB.

To enable this feature, navigate to site settings, find the Customise Email Notifications section and tick the box next to Use your SMTP server.

Note: If you’re using your own sending server, Tableau will attempt to send a subscription email with a subset of the attachment that is under the 10 MB limit, but this isn’t guaranteed. If Tableau can't send the attachment, you'll see a message letting you know that the attachment is too large to send.

## Suspended Subscriptions

By default, a subscription is suspended after 5 consecutive subscription failures.

### Resume suspended subscriptions

Subscription owners can resume subscriptions:

- from My Subscription tab in Content Settings
- from the Subscriptions tab per workbook

When a subscription is resumed, the alert failing count goes back to zero. The next evaluation of the subscription will occur at the next scheduled evaluation time.

### Can't set subscription frequency to "When Data Refreshes"

You can set subscriptions to run when an extract refreshes if the workbook uses a connection to a published extract. When creating or modifying a subscription, you might not see a Frequency option if the workbook uses:

- An extract refresh through Tableau Bridge
- More than one extract refresh
- A live data connection

**Note**: If a workbook's data source contains multiple connections where one connection is to a published extract and the other connection requires Tableau Bridge, you might be able to set the subscription frequency to When Data Refreshes. If selected, the subscription will run on the extract refresh, not the Tableau Bridge refresh.

## Missing data quality warnings or sensitivity labels

Data quality warnings and sensitivity labels are included in subscription emails when:

- Tableau Server or Tableau Cloud is licensed with Data Management. For more information, see [About Data Management](https://help.tableau.com/current/online/en-gb/dm_overview.htm).
- Tableau Catalog is enabled. For more information, see [Enable Tableau Catalog](https://help.tableau.com/current/online/en-gb/dm_catalog_enable.htm).
- In site settings, the tick box under High-Visibility Data Labels in View and Workbook Subscriptions is selected. (In earlier versions, the tick box is under Data Quality Warnings in Subscriptions.)