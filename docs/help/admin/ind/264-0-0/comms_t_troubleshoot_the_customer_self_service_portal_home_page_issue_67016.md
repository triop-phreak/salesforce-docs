---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ebd1bdcd0eabcda047b98136fe16a527aee2d09ba66385ea6ed3d27f00f29b9
title: Troubleshoot the Customer Self Service Portal Login Issue (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_troubleshoot_the_customer_self_service_portal_home_page_issue_67016.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_troubleshoot_the_customer_self_service_portal_home_page_issue_67016.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be1045f9f29e4a0e72c3e95879c5d502ed9ba49ea7e20368a111a88f5974fa20
description: "If the home page redirects you to the login page or reloads repeatedly, then perform the following steps:"
products:
  - Communications
release: "264"
---
# Troubleshoot the Customer Self Service Portal Login Issue (Managed Package)

If the home page redirects you to the login page or reloads repeatedly, then perform the following steps:

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. Go to **Setup**.
2. In Quick Find, enter _All Sites_ and click **All Sites** under Digital Experiences.
3. Go to the builder of your site by clicking **Builder**.
4. Click the gear icon labeled **Page Properties** to go to Pages.
5. Click the **Page Variations** tab under Home.
6. Expand the **Show More** menu for LoggedInHomePage and select **Delete**.
7. Click **+New Page Variation** and then click **+New Blank Page**.
8. Under Current Layouts, select 1 full-width column, and click **Next**.
9. Enter the name "LoggedInHomePage" and click **Create**.
10. Expand the **Show More** menu for the newly created LoggedInHomePage page variation, and select **Assign**.
11. Select LoggedInUser and click **Assign**. Then click **Done**.
12. Expand the Page Variations menu next to the gear icon and select the **LoggedInHomePage** page variation.
13. Expand the Components menu to drag and drop sfi\_SelfServiceHomeWrapper.
14. Click anywhere on the page, and enter “{!recordId}” in the pop-up field.
15. Publish the site.