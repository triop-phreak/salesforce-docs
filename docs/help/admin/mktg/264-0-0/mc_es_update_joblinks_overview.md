---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0bf19c14a562e1d713cdb8944579416cceb9bdba76676772ce06f776ed064be
title: Update Job Links Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_update_joblinks_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_update_joblinks_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2c599f632da58ad3e4dd733e7b84426271ab7c552998eab9c4e9ca0b4bc87ca
description: Use the Update Job Links feature in Email Studio to edit links in a job after an email send completes. To use this feature, you must allow click tracking. The email job status must be Completed or Canceled. Only account users with View Tracking or View History permission can view this feature. Only the administrator or users with Create or Edit Email permissions can edit the link in the job. You may need to refresh the email and browser for the changes to take effect.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Update Job Links Overview

Use the Update Job Links feature in Email Studio to edit links in a job after an email send completes. To use this feature, you must allow click tracking. The email job status must be Completed or Canceled. Only account users with View Tracking or View History permission can view this feature. Only the administrator or users with Create or Edit Email permissions can edit the link in the job. You may need to refresh the email and browser for the changes to take effect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Text Only emails cannot be updated. New personalization strings and AMPscript variable references can't be added. Links older than 90 days old may not be available to edit.

You can edit the URL base, including the protocol, hostname, and path, and the URL parameters field and value pairs for the query string. When you edit a link after a send only the email associated with the specific job changes. The original email does not change. If the email is associated with an automation or transactional send, you must stop the automation or pause the transactional send, change the link in the email, then republish and restart the automation or transactional send.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note For dynamic or personalized emails with AMPscript that reference a different URL for certain scenarios via a variable and the RedirectTo function, you can edit and update links. However, you can only update it to a single static URL that contains the full anatomy of the URL (protocol, hostname, and path). The RedirectTo function cannot be used with Analytics String.

- **[Update a Job Link](https://help.salesforce.com/s/articleView?id=mktg.mc_es_update_job_link.htm&release=264.0.0&type=5)**  
    Follow these instructions to update job links in Email Studio Tracking.