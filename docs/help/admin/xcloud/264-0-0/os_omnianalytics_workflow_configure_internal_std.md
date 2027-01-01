---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ecdf329d865cd8cea99afb44a00164cc62deae827e6adcd545b5492c240557c
title: Configure Internal OmniAnalytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnianalytics_workflow_configure_internal_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_workflow_configure_internal_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 971b984a37f1df3f302c9452b95aa3023e8ec24eaeb260f099785befb7820e39
description: OmniAnalytics can track user interactions with Omniscripts and Flexcards without the use of a third-party analytics provider.
products:
  - Omnistudio
release: "264"
---
# Configure Internal OmniAnalytics

OmniAnalytics can track user interactions with Omniscripts and Flexcards without the use of a third-party analytics provider.

Use this workflow to build your OmniAnalytics capabilities.

1. [Create a Tracking Group and Add Components to Track](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_create_tracking_group_and_components_std.htm&release=264.0.0&type=5 "To specify a group of components that you want to track together, create a Tracking Group and add Omniscript and Flexcard components to it.").
    
    Specify the example Omniscript and Flexcard as components to be tracked.
2. [Add Tracked Components to a Lightning App Page](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_edit_lightning_app_page_std.htm&release=264.0.0&type=5 "Users interact with Omniscripts and Flexcards via Lightning App Pages. However, instead of directly adding Omniscripts and Flexcards to pages, you add wrapper components that make the Omniscripts and Flexcards available to OmniAnalytics.").
    
    Create an example page that includes the example Omniscript and Flexcard.
3. [View Tracked Data in the Tracking Group](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_view_data_tracking_group_std.htm&release=264.0.0&type=5 "After you add tracked components to a Lightning App page, you generate and view reports of the tracked data in the tabs for these components on the Tracking Group page.").