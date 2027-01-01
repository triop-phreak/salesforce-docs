---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e81e798800cfc02587a66d7d21fdd2bad006f32518d0bc44358a9c340d48a8a
title: Lead Inbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_lead_inbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_lead_inbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd5e723d0d35e8a748455633dce506d13d1935866fd6ba3b2864308502a89332
description: Use the Lead Inbox component to share a common pool of leads with partners in your site.
products:
  - Experiences
release: "264"
---
# Lead Inbox

Use the Lead Inbox component to share a common pool of leads with partners in your site.

The lead inbox uses a queue and the list view associated with a queue to pass leads to partners. Partners included in the visibility settings for the queue and list view can see and accept leads from the Lead Inbox. Accepting a lead makes the user the owner of the lead.

1. Click the Lead Inbox component on the page you’re configuring. By default, the Lead Inbox component lives on the Home page of the Partner Central template.
2. In the property editor, configure the properties for the component:
    
     
    | Property | Details |
    | --- | --- |
    | Title | Specify a title for the lead inbox. The default title is Lead Inbox. |
    | Number of Leads | Specify the number of leads to display in the lead inbox. The default value is 5. |
    | Sort Order | Select a sort order for the list of leads. You can sort by the date on which the lead was created, ascending or descending. |
    | Link to the leads list view | Select to show a link to a lead list view on the lead inbox. |
    | Linked List View | If you selected the previous option, specify the leads list view you want to show a link for. By default, the first leads list view in the org is selected. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Lead Inbox Component:

![Lead Inbox component in Partner Central](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lead_inbox.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")