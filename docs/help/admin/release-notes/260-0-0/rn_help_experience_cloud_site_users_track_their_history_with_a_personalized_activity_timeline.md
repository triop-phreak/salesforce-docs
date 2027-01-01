---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 892f352675697574b0b286fd337d030729da19cb85bab96c91ccbd633c4baf5e
title: Help Experience Cloud Site Users Track Their History with a Personalized Activity Timeline Wrapper
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_help_experience_cloud_site_users_track_their_history_with_a_personalized_activity_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_help_experience_cloud_site_users_track_their_history_with_a_personalized_activity_timeline.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6090771df4fe779badb499434620b5d4d406fde3cf0177a467abb6bde4d1894
description: Give your Experience Cloud site users a clear view of their activity history with an in-page timeline wrapper that highlights logins, case updates, messages, Website Engagement, and Web Search Engagement events. Site members can quickly understand what has happened, where they left off, and what has changed since their last visit, without navigating multiple pages.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Help Experience Cloud Site Users Track Their History with a Personalized Activity Timeline Wrapper

Give your Experience Cloud site users a clear view of their activity history with an in-page timeline wrapper that highlights logins, case updates, messages, Website Engagement, and Web Search Engagement events. Site members can quickly understand what has happened, where they left off, and what has changed since their last visit, without navigating multiple pages.

**Where:** This change applies to Aura sites accessed through Lightning Experience and Salesforce Classic in Enterprise, Professional, Unlimited, and Developer editions.

**Who:** Experience Cloud site users with standard access to the site, permission to view their own activity feed, and Manage Timeline. Customers accessing Experience Cloud sites require Customer Community Plus licenses.

**Why:** Customers often lose track of past interactions, leading to repeated questions and unnecessary support cases. A consolidated timeline wrapper helps users orient themselves, review progress, and resume tasks with confidence. By surfacing events such as logins, messages, case updates, Website Engagement, and Web Search Engagement, the timeline provides transparency and strengthens trust by giving users a full record of their engagement.

**How:** Create a Timeline on the User base object and configure it to show events from the user’s unified profile, including logins, messages, case updates, Website Engagement, and Web Search Engagement. In Experience Builder for Aura sites, drag the Timeline Wrapper into your site’s navigation area and select the appropriate timeline from the Configuration dropdown.