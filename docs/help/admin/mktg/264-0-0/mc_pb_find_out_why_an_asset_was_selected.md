---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0591dc16a2377b9ec4498c9c6860d42791c2413b834caf5e37a6fcd66b1da72
title: Find Out Why an Asset Was Selected
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_find_out_why_an_asset_was_selected.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_find_out_why_an_asset_was_selected.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce5f6c4aba878b584f0accf12cf6751227235480fecd7e4c59ef34f8f80152f4
description: Search by subscriber key to review the details of an asset that was selected because of its likelihood to engage a specific subscriber. Find out why Einstein Content Selection didn’t select other assets.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Find Out Why an Asset Was Selected

Search by subscriber key to review the details of an asset that was selected because of its likelihood to engage a specific subscriber. Find out why Einstein Content Selection didn’t select other assets.

Use this page to view information about a subscriber and the assets Einstein selected for them. View the subscriber’s profile attributes, the email send jobs that sent messages to the subscriber, and the assets that Einstein selected. If an email open event isn’t recorded for a subscriber, email send jobs sent to the subscriber are listed, but no assets appear.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note Some email client providers’ security updates can result in an email open without user engagement.

Profile attributes are shown in their current state. Profile attributes can change after Einstein selects an asset.

1. Click **View Selections** in Performance Analytics.
2. Add a subscriber key and search.
    
    A list of emails sent to the subscriber that include the Einstein Content Selection content block appears.
3. Select a send to view the assets evaluated for that subscriber for that send.
4. Click an asset’s link for details, including which assets were ineligible for selection and why.
    1. To see its attributes and performance in the Asset Details pane, select an asset.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
        
        Note Clicks refer to the most recent time the subscriber clicked or tapped the asset image, not the other links within the message.
    2. To see the selection and exclusion rules that were configured to guide Einstein’s selections in your account, click **Selection Rules** on the Selection Details page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note Assets display their current value and can change after selection time.