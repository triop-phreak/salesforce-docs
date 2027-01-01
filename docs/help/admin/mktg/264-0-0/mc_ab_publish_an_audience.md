---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ed16e8bf062d491dcb2a82bd09413b79710f79e01036befcdea11062ee295e5
title: Publish an Audience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_publish_an_audience.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_publish_an_audience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38860db468a1c2fa2f2bbae005ef51a0c65679eada0e99ada8430cef653a77a6
description: Publish an audience in Audience Builder to use with messaging in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Publish an Audience

Publish an audience in Audience Builder to use with messaging in Marketing Cloud Engagement.

1. From the Audiences page, select or create an audience.
2. After defining your audience and segments, click the **Publish** tab. When you publish an audience with no audience criteria or segments, you publish the total amount of your subscribers.
3. Complete these actions.
    1. Segments to be published - Select the segments to publish. Audience Builder suppresses unselected segments from the publish definition.
    2. Save Location - To store your publish definition, select a location. To create a folder, click **New Folder**.
        
        If you select Salesforce as your Audience channel filter, the channel locks on publish and only publishes to the Salesforce Data Extension folder. When using Emails Sends, you can only use audiences published in this folder. You can’t use a standard audience.
    3. Notification Settings - Enter the email addresses to notify regarding the status of the publish. Separate multiple addresses with a comma.
    4. Attributes to append - Select the attributes to append to your audience. This process allows you to use simple substitution strings to look up personalization values. If no set exists, click **Create Set** and build your set. Choose a dimension and select attributes to include in the set. You can choose up to 10 attributes. Created sets appear under Attributes to be appended. You can select a set to see its contact information.
4. Click **Save and Publish**.
5. To publish the new or modified audience, click **Refresh and Publish**.