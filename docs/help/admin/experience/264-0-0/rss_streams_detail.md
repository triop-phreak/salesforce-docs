---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b192f9b6524d07a5473e2c74c4f393a77d7d05bda1d4c39168361773a463afb
title: Stream Detail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_streams_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_streams_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e92c03c63083827f08595511edd29eb2469ba2a75456f74704e4590538b61cb2
description: The Stream Detail component is available to repair the Stream Detail page in the event its Stream Detail component is mistakenly removed.
products:
  - Experiences
release: "264"
---
# Stream Detail

The Stream Detail component is available to repair the Stream Detail page in the event its Stream Detail component is mistakenly removed.

1. In the Experience Builder, select the **Stream Detail** component in the page you're configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Stream ID | Stream ID has a default variable value that gets the ID of whatever stream was selected on the Stream List page. We recommend that you leave this value at its default, {!recordId}. Changing this value fixes the display to one stream that only one site member has access to. That is, the member who created the stream with the fixed ID you enter here. |