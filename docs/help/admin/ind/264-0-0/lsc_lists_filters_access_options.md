---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02f7b613a1d9398f20ab8f9d48f1bb92dd16621320b2ed6dc013762abb27668a
title: Set Up Filter Access and Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_lists_filters_access_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_access_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98ca0677be446f66f24027f17a80db7ee7bf7a990893aa01af7666a21a4a8694
description: Determine the types of account filters that your users can create and share. Turn on dynamic and advanced filters, turn on filter sharing so users can search for accounts outside their aligned territories.
products:
  - Life Sciences
release: "264"
---
# Set Up Filter Access and Options

Determine the types of account filters that your users can create and share. Turn on dynamic and advanced filters, turn on filter sharing so users can search for accounts outside their aligned territories.

Define which type of filters users can create and share filters with each other.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Lists and Filters**, and then select **Filters**.
3. Select whether to apply the settings to all the profiles in your org or to a specific profile.
4. In the General Settings section, customize filter behavior.
    1. Select **Let users create account filters** so users can create dynamic account filters.
        
        Only accounts with a valid preferred contact point address within the territory appear in dynamic filter results.
    2. To let users share filters on the desktop app, select **Let users share filters**.
        
        To configure sharing for routines, see [Configure Calendar Parameters](https://help.salesforce.com/s/articleView?id=ind.lsc_calendar_parameters_setup.htm&release=264.0.0&type=5 "Customize the calendar experience by configuring the parameters for the calendar display, account search, business hours, routines, and event indicators. You can apply these settings across your organization or to specific user profiles.").
    3. Select **Let users view and search shared accounts** so users can search for and view shared accounts beyond accounts aligned to their territory on the desktop site.
        
        In the mobile app, only the **All Accounts** list (**Aligned Accounts** on the desktop site) is available, showing accounts in the rep's territory. For more information, see [Mobile App Configuration for Lists and Filters](https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_database_schema_metadata_cache.htm&release=264.0.0&type=5 "These metadata cache settings and account sync conditions support the Life Sciences Cloud mobile app lists and filters.").
    4. Select **Let users view Advanced Filters** so users can build advanced dynamic filters across other related objects that use standard reports.
        
        Because advanced filters use standard reports to show results in the account list, turn on the required report and dashboard configurations. To support advanced filters on the desktop site and in the mobile app, see [Reports and Dashboards Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_reports_dashboards.htm&release=264.0.0&type=5 "Use reports and dashboards to deliver information to your Life Sciences Cloud mobile app users in the ways that work best for them.") and [Mobile App Configuration for Lists and Filters](https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_database_schema_metadata_cache.htm&release=264.0.0&type=5 "These metadata cache settings and account sync conditions support the Life Sciences Cloud mobile app lists and filters.").
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note To create advanced filters, you can use only reports that include the Account ID field.
5. Save your changes.