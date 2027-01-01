---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c83b7ebd90441131459649a1d23e3085ee93a33a3091196dcbc0ffa8e87884f
title: Hide the Omnistudio App While Using the Standard Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hide_omnistudio_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hide_omnistudio_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f02b5e70f8df4c2c3accc56c19e6334a913634e3f233a6ee84fa84dfbaf966a6
description: To enable better performance and faster load times for list views, hide the Omnistudio app from App Launcher and make component search the default option for your org. This way, users can search for Flexcards, Omniscripts, Integration Procedures, or Data Mappers directly, instead of searching for the Omnistudio app.
products:
  - Omnistudio
release: "264"
---
# Hide the Omnistudio App While Using the Standard Designer

To enable better performance and faster load times for list views, hide the Omnistudio app from App Launcher and make component search the default option for your org. This way, users can search for Flexcards, Omniscripts, Integration Procedures, or Data Mappers directly, instead of searching for the Omnistudio app.

Your org must have and use the Omnistudio standard designer.

As an admin, you can hide the Omnistudio app from specific user profiles. Once done, these users can search for the component they want to use and load the list view for the component directly.

1. From Setup, find and select **App Manager**.
2. Search for the Omnistudio app to find it.
3. Click the dropdown arrow next to the app and select **Edit**.
4. In the app editor:
    1. Scroll to User Profiles.
    2. Move the profiles that shouldn’t have access to the app from **Selected Profiles to Available Profiles** by using the arrows.
5. Save your changes.