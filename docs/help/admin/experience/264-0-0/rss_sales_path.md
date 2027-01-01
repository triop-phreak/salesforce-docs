---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb36ff4b2bc6be64b31c120aaf3a66068f1e1274f6ba716cc177225b839638aa
title: Path (Experience Builder Site Component)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_sales_path.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_sales_path.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d04b4e16addb8cd2d64b3301a42bad364cca310ae454fd677f577e8a95afa68
description: On object detail pages in Experience Builder sites, use the Path component to indicate and mark the path through a business process.
products:
  - Experiences
release: "264"
---
# Path (Experience Builder Site Component)

On object detail pages in Experience Builder sites, use the Path component to indicate and mark the path through a business process.

You can add the Path component to Experience Builder site object detail pages for the following objects:

- Account
- Asset
- Campaign
- Case
- Contract
- Lead
- Opportunity
- Order
- Partner Fund Allocations
- Partner Fund Claims
- Partner Fund Requests
- Partner Marketing Budgets
- Product Request
- Product Request Line Item
- Product Service Campaign
- Product Service Campaign Item
- Service Appointment
- Service Contract
- Work Order
- Work Order Line Item
- Custom objects

For an overview of setting up Path in Salesforce, see [Guide Users with Path](https://help.salesforce.com/articleView?id=path_overview.htm&language=en_US). The Path component is intended for a wide-column layout. Add it to columns that are at least 50% wide, though full columns are best.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note To make paths available on mobile devices, configure a custom path for mobile. In the mobile app, Path supports leads and opportunities only.

1. Set up a [sales process in your org](https://trailhead.salesforce.com/en/modules/admin_intro_opptys_leads/units/admin_intro_opptys_leads_opportunities). If you’re creating a path for service appointments, work orders, or work order line items, you can skip this step.
2. Set up the path in the Setup menu.
    1. From Setup, enter Path in the Quick Find box, then select **Path Settings**.
    2. Click **Enable**, and then click **New Path** to create a path.
3. [Create object pages](https://help.salesforce.com/articleView?id=community_builder_create_page.htm&language=en_US) in Experience Builder (for any object that supports Path).
4. Drag the **Path** component onto the detail page that you’re configuring.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Path component:

![Sales Path component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/rss_sales_path.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")