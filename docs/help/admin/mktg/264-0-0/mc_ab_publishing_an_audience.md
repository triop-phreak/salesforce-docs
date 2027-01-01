---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2c6a837830d54951a0b1643ffd60819a747e17e99ef9d8464ee1f1e5ed07944
title: Audience Publishing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_publishing_an_audience.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_publishing_an_audience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ce512db69c7dd881d486f08ca25ab3f1e19f24ffdf6a0d145e3055fa4b20a96
description: After you filter and segment your audience in Audience Builder, you can publish your audience as a publish definition. Publish definitions represent data extensions containing the filter and segment data you defined in the audience. Use publish definitions across the Marketing Cloud Engagement in other applications. Access your published definition in the Audience data extension folder, located in Email Studio under the Subscribers tab.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Audience Publishing

After you filter and segment your audience in Audience Builder, you can publish your audience as a publish definition. Publish definitions represent data extensions containing the filter and segment data you defined in the audience. Use publish definitions across the Marketing Cloud Engagement in other applications. Access your published definition in the Audience data extension folder, located in Email Studio under the Subscribers tab.

## Publish Features

- Status - Shows status of an audience as either published or not published
- Channel - Shows which channel this audience published to
- Notifications Settings - Enter email addresses to notify upon the success or failure of a publish.
- Save Location - Navigate to the data extension folder to which to publish your audience
- Save Behavior - Defines how the system handles the published audience and its records if the data extension exists in the selected location.
    
    - Overwrite existing records - This option replaces all records in the audience with new records.
    - Save as new audience - This option saves records in a new data extension in the selected save location.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/images/icon_warning.png)
    
    Warning Warning: Updates to the save behavior or audience name deletes the associated data extension, and active messages that use the edited audience fail.
- Tracking Code - Enter a tracking a code for analytics and tracking purposes.
- Create Publish Activity - After you select this checkbox, the system creates a new activity located in the Email Studio Interactions Section under Audience Builder. Use this activity in Email Studio Interactions or Automation Studio. The system only creates this activity once, and the activity inherits the name of the audience and is no longer selectable. We DO NOT change the name of the activity when you change the name of the audience.
- Segments to be published - Segments from the Segment tab appear here. You can select which ones you want to include in your published audience.
- Publish audience for each segment - Select this box to publish each segment selected as its own sendable audience.
- Attributes to be Appended - Select the attributes you want to append to your audience to use simple substitution strings to look up personalization values.
- Publish Preview - View an audience and segments before you publish the audience. Search for a specific subscriber key and see which segment they appear in. View appendable attributes of the preview subscribers.
- Save and Publish or Refresh and Publish - Click Save and Publish to publish the audience for the first time. Click Refresh and Publish to publish that audience again with refreshed information.

## Publish Preview

Publish preview lets you view an audience and segments before you publish the audience in your account. Search for up to 10 specific subscriber keys and see which segment they appear in. You can also view appendable attributes of the previewed subscribers. If appending attributes for subscribers, you can view them in the appropriate column to validate your expectations before publishing.

Contact Global Support or your Engagement account executive to enable this feature for your account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/images/icon_note.png)

Note If you use capping and splitting, the previewed audience includes random contacts. We do not guarantee that the existence of a subscriber in the preview indicates that contacts appear in the published audience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/images/icon_note.png)

Note If you uncheck a segment, the counts do not reflect the actual count of subscribers. We plan to resolve this known issue.

- **[Include an Appended Attribute in Your Audience](https://help.salesforce.com/s/articleView?id=mktg.mc_ab_include_appended_attributes_in_your_audience.htm&release=264.0.0&type=5)**  
    Follow these steps to include an appended attribute in your Audience Builder audience.
- **[Navigate to a Publish Definition](https://help.salesforce.com/s/articleView?id=mktg.mc_ab_navigate_to_a_publish_definition.htm&release=264.0.0&type=5)**  
    Follow these steps to navigate to a publish definition in Audience Builder.
- **[Publish an Audience](https://help.salesforce.com/s/articleView?id=mktg.mc_ab_publish_an_audience.htm&release=264.0.0&type=5)**  
    Publish an audience in Audience Builder to use with messaging in Marketing Cloud Engagement.