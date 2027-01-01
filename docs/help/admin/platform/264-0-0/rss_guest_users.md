---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9f2ce55094693f052a5264374bef2f932eec974f31e8d9841f82054b624c540
title: Set Up Web-to-Case for Guest Users in an Experience Builder Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/rss_guest_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.rss_guest_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c75924e6ea086df48b404a441b9e1d86fbfa75c2e487c19e00fbbce250291de
description: When you set up Web-to-Case along with a case quick action, guest users can create a case without having to log in.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Set Up Web-to-Case for Guest Users in an Experience Builder Site

When you set up Web-to-Case along with a case quick action, guest users can create a case without having to log in.

To let guest users create cases, first create a case page layout for unauthenticated users. This allows you to capture and create basic information that would already be associated with a registered user.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Assign case field-level security and guest user actions appropriately so guest users have access to what they need but can’t see your company private information. We always recommend that you authenticate users who are creating or interacting with records.

1. From Setup, enter Web-to-Case in the Quick Find box, then select **Web-to-Case**.
2. Select **Enable Web-to-Case**.
3. To ensure that guest users can log cases through contact support, from Setup, enter Digital Experiences in the Quick Find box, then select **All Sites**.
4. Select **Builder** next to the site you want to edit.
5. Drag the Create Case Form component on any page.
6. Configure the component properties.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png)

Important When guest users create cases using Web-to-Case, the case owner field is set as the site guest user. Set up an assignment rule, trigger, process, or flow to automatically change the record owner to a user or queue within your org. If the site guest user remains the case owner, anyone who has guest access to your site can see the record in question.