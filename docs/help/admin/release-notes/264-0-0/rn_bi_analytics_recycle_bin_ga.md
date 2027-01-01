---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d0bacbc7f6e34522e8bf57e28401ce3de360fe9501d155e0a11d77d6096d7f5
title: Protect Your Work with a Dedicated CRM Analytics Recycle Bin (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_analytics_recycle_bin_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_recycle_bin_ga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c71367741cc88fe347a4164327c9f4fe373288f4815e21df6e4a9fab6666bec2
description: Safeguard your critical analytics by moving deleted dashboards and lenses to a dedicated recycle bin instead of losing them forever. View, manage, and restore these assets to their original state while automatically pausing associated subscriptions and notifications during the retention window.
products:
  - Cross Cloud
release: "264"
---
# Protect Your Work with a Dedicated CRM Analytics Recycle Bin (Generally Available)

Safeguard your critical analytics by moving deleted dashboards and lenses to a dedicated recycle bin instead of losing them forever. View, manage, and restore these assets to their original state while automatically pausing associated subscriptions and notifications during the retention window.

**Where:** This change applies to CRM Analytics in Lightning Experience. CRM Analytics is available in Developer Edition and for an extra cost in Enterprise, Performance, and Unlimited editions.

**How:** To recycle a dashboard or lens, in edit mode, select **Move to Recycle Bin** from the Action menu.

![Move to Recycle Bin.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_bi_analytics_recycle_bin_ga.png)

Access the Recycle Bin on the Home page to manage your deleted assets. You have a 30-day window to restore items before they are permanently removed.

![Recyle bin with a warning that assets are deleted in 30 days.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_bi_analytics_recycle_bin_ga_2.png)

Starting in Winter ’27, moving a dashboard or lens with a Slack subscription to the Recycle Bin hides the subscription instead of permanently deleting it. When you restore the asset, the subscription resumes automatically.