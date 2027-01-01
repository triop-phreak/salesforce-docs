---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c624a8287e820607037ed23503fdfa3f208f243ba5ccf44ef8957d225c1b47e8
title: Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 845f9faca2182f7178f0eb243d069fec412f86ac747ff10d2b18ffd03cee24de
description: View your events and others’ calendars from your Experience Builder site on your desktop or mobile device.
products:
  - Experiences
release: "264"
---
# Calendar

View your events and others’ calendars from your Experience Builder site on your desktop or mobile device.

Your admin can configure the calendar to display details in the side panel of the calendar component or they can hide the sidebar. Calendar sidebars are turned on by default and display your “My Events” calendar and other users’ calendars that have been shared with you. If your calendar is set up to display the side panel, you can collapse it if you need more space.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note There are a few things to keep in mind when using calendars from a site:

- The option to hide or open the side panel in the Experience Cloud site Calendar is only available in calendars that have been configured to **Show Calendar Sidebar**.
- Internal users and partners users can add a public calendar to their Other Calendars section.
- When added as attendees, partners can see the event preview card, but they can’t edit or view complete event details.
- Customer users can’t access public calendars and events.
- Customer and partner users can’t add user records as attendees to events.
- Partner users can invite people to calendar events using their email addresses. Because partner users can’t access other partner users’ email addresses, they can’t invite other partner users to calendar events.
- Partner users can’t view shared calendars from mobile devices.

You can share your My Events calendars with other team members and add their calendars to your view. If you want to change one of your events, simply drag it to a new time slot.

1. Select the **Calendar** component in the page you're configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Show Calendar Sidebar | To display the calendar sidebar by default, select this option. To work with this item, use the full Salesforce site. |
    | Show Other Calendars | To display calendars that have been added to user’s calendar view, select this option. To work with this item, use the full Salesforce site. |
    | Let Users Create New Calendars | Turn on this option to create a calendar. To work with this item, use the full Salesforce site. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

![Calendar component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/calendar_component.png)