---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bcbc72ae45ce959ac099d3d8fbe4607817d78075a76c806679adeff8a1ec36b
title: Custom Outbound Engagement Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outbound_engagement_custom_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outbound_engagement_custom_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b648abe1240f91b48296c4029ba40700f151c40472b7b2d4ac71d7e546c0648e
description: Create outbound engagement templates that connect existing flows or campaigns to the pages where your users send communications. Classify each template by business area, purpose, and usage type so that users can find the right template when they need it.
products:
  - Marketing Cloud Next
  - Loyalty Management
  - Cross Cloud
release: "264"
---
# Custom Outbound Engagement Templates

Create outbound engagement templates that connect existing flows or campaigns to the pages where your users send communications. Classify each template by business area, purpose, and usage type so that users can find the right template when they need it.

## How Custom Templates Work

An outbound engagement template defines:

- Classification: The business area, purpose, and usage type that identify the template. The system uses the business area and purpose to filter templates in the template-selection window.
- Distribution method: The flow or campaign that sends the communication. The selected flow or campaign must be active and available to your user.
- Placement: The Home page, record page, or list page where the template is available. You can add the same template to multiple placements.

## Distribution Methods

When building from scratch, you select an existing flow or campaign as the backbone of your template.

- Flow-based templates: Use an active flow to power the template. Flows handle the communication logic, such as sending emails or SMS messages when triggered.
- Campaign-based templates: Use an existing campaign that already has an active flow associated with it. The campaign organizes and executes the content distribution.

## User-Triggered Messaging

For a manually run communication, configure a template to let users trigger communications directly from a list view, such as Loyalty Program Members or Contacts. Instead of waiting for a scheduled event, users select records on the list page and send messages immediately without creating a campaign for each request.

For example, configure a manually run template for the Loyalty Program Member list page. A service rep can then select members who requested a statement and send the statement without creating a new campaign.

- **[Create a Custom Outbound Engagement Template](https://help.salesforce.com/s/articleView?id=ind.outbound_engagement_create_custom_template.htm&release=264.0.0&type=5)**  
    Create a custom outbound engagement template by selecting an existing flow or campaign, configuring template details, and defining where the template appears in your org. Optionally enable on-demand mode so that users can trigger communications directly from list views.