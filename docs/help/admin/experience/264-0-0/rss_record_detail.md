---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 283dd7f9e80089a31715094eba04e2858aadf36f2dc1b344d96193f53f8a1b1c
title: Record Detail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_record_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_record_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 539642f01cc6c3d8f23d04071b191a1cb94996e9e2fa770ad952263a1e90b1e3
description: Add the Record Detail component to a record detail or a custom page to show record information stored in Salesforce. This component is a great way to share information with site members who need it most, such as partners.
products:
  - Experiences
release: "264"
---
# Record Detail

Add the Record Detail component to a record detail or a custom page to show record information stored in Salesforce. This component is a great way to share information with site members who need it most, such as partners.

Users accessing the site on a mobile device have access to actions from the record detail page. For example, a partner user with create and edit access to accounts can create accounts or update an account as needed. However, edit inline, available on desktop, doesn’t function in mobile or tablet display.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note To display the record feed, use one the feed components with the feed publisher component. To show the related records, use the [Related Record List](https://help.salesforce.com/s/articleView?id=experience.rss_related_record_list.htm&release=264.0.0&type=5 "The Related Record List component shows, in a list, a single type of record related to a record. For example, if you’re looking at an account, you can see a related list of contacts for that account. Use the Related Record List component on a generic Related Record List page or on a custom page. Members can create records from the list and from lookups.") component. To show a combination of record details, related lists, and the record feed together, we recommend using the composite [Record Information Tabs](https://help.salesforce.com/s/articleView?id=experience.rss_record_information.htm&release=264.0.0&type=5 "The Record Information Tabs component allows the user to display record information using tabs for Record Details, Related Records, Feed, and Activity Timeline.") component.

1. Select the **Record Detail** component in the page you're configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Record ID | The record ID. Typically, this field automatically picks up the record ID when the page loads. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

Example of a Record Detail component on a site.

![Record Detail component used in a community.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/record_detail.png)

Example of actions on a mobile device.

![Example of actions on a mobile device](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_mobile_actions.png)