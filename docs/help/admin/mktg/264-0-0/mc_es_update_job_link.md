---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ee8dd0d516c45da5ef541d5ce0d8d23e5edb73cd7fdd472c8310ed4c3678174
title: Update a Job Link
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_update_job_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_update_job_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a60763abc13003cc95e4edfcbf7d00dc8260a464952f2256d3639fd3c8216840
description: Follow these instructions to update job links in Email Studio Tracking.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Update a Job Link

Follow these instructions to update job links in Email Studio Tracking.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note When Web Analytics Connector (WAC) is enabled and the link to update contains email\_XtraLinkParameters data, the redirect link update cannot be completed. These links will not resolve after being edited unless the redirect is replaced with a static url.

To update a job link:

1. Navigate to Email Studio.
2. Select Tracking and choose **Sends**.
3. Click an email link in the Name column.
4. Click the **Job Links** tab.
5. Select the URL ID to edit.
6. Enter the new full URL field.
7. Enter the URL Parameters field. You can add and remove query string parameters to the URL as needed, but you must edit each parameter separately.
8. Optional: Click **Add Parameter** to add a field and value pair.
9. Click **Save**.
10. Click **Change Link**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_example.png)

Example

**Edit a URL Field**

In the URL field, you enter the full URL path that includes https://. For example, if the link in your email is https://cl.exct.net/?utm\_medium=NorthernTrail, the URL is https://cl.exct.net/.

The system validates your link which cannot contain invalid these invalid characters /":\*|< >. It also verifies that your link contains the full URL path with the valid protocol such as https://.

**Edit URL Parameters**

In the URL Parameters field, you enter the value pairs that occur after the base URL. For example, if the link in your email is https://cl.exct.net/?utm\_medium=NorthernTrail, the parameter is utm\_medium=NorthernTrail. You can add and remove query string parameters to the URL as needed, but you must edit each parameter separately.

The system checks for duplicate parameters and validates your link which cannot contain invalid these invalid characters /":\*|< >. Also, the system automatically adds the following characters where appropriate: ?, =, &.