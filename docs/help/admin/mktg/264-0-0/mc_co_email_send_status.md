---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7281cb1c23585f3315390df0843d7df193fcc048ff2a61b456720ef4b6e176cd
title: Email Send Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_email_send_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_email_send_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 373d259a9358f28d272559ce931d6bed8fbef9f781f869f6b2cfed68d6e105af
description: When completing email sends through Marketing Cloud Connect for Marketing Cloud Engagement, the status of the email send in Engagement can differ from the status in Sales or Service Cloud. These statuses are based on the latest managed package.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Email Send Statuses

When completing email sends through Marketing Cloud Connect for Marketing Cloud Engagement, the status of the email send in Engagement can differ from the status in Sales or Service Cloud. These statuses are based on the latest managed package.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)

Tip Email status is listed in these locations:

- The Send Status field on the email send detail page in Sales or Service Cloud
- The Status column of the Tracking page in Engagement

  
| Status in Marketing Cloud | Status in Sales or Service Cloud | Description |
| --- | --- | --- |
| \-- | Scheduled | The Salesforce send definition is created and scheduled to send in Sales Cloud only. |
| Pending, Scheduled | Queued for Processing | The scheduled send reached the designated send time and is awaiting the Sales Cloud workflow to call sync subscribers. |
| In Process | Processing Data | The sync subscribers request is processing. |
| Scheduled | Send Queued | The send is queued in Engagement. |
| In Process | Sending | The request to queue the send in Engagement is complete. The send can’t be canceled. |
| Completed | Pending Tracking Subscription | Engagement completed the send, but it isn’t subscribed for tracking yet. |
| Completed | Completed | Engagement notified Sales Cloud that the send is complete. |
| Paused | Paused | The send is paused in Engagement. |
| Failed | Failed | The send failed, and an error message provides details. |
| Canceled | Canceled | The Salesforce send definition is canceled. |
| Deleted | Deleted | The send is deleted in Engagement. |