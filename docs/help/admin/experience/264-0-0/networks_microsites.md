---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd7dcd68fb4814b0efc8c7d0e9eb47ac0b3ec5b416f309ff287a06efb554964d
title: Create Special Purpose Websites with Microsites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_microsites.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_microsites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d7d8ce7caf6991f5067559593ed3e6bf68d3384f50ad906c155e24fcb573c61
description: Microsites are useful for everything from event pages to lightweight websites. Using the Microsite template, you can create a site with built-in navigation and layout components that are responsive and easy to customize.
products:
  - Experiences
release: "264"
---
# Create Special Purpose Websites with Microsites

Microsites are useful for everything from event pages to lightweight websites. Using the Microsite template, you can create a site with built-in navigation and layout components that are responsive and easy to customize.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Before You Begin

Microsites are high-performance websites often designed for specific opportunities and singular use cases. Before you start designing your microsite, we recommend that you keep these things in mind.

- The Microsite template offers limited support for standard components. For a list of supported components, see [Standard Components for LWR Templates](https://help.salesforce.com/s/articleView?id=experience.networks_byo_lwr_components.htm&release=264.0.0&type=5 "Standard components are built by Salesforce. Build Your Own (LWR) and Microsite (LWR) templates include record experiences such as Record Detail and Actions Bar (beta availability varies by release). LWR templates also support no-code data binding to dynamically show CRM and CMS data without custom code.").
- To achieve the best possible performance at scale, we recommend serving microsites from a content delivery network (CDN). For more information about the Experience Cloud CDN, see [Serve Your Experience Cloud Site with the Salesforce Content Delivery Network (CDN)](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_salesforce_cdn.htm&type=5&language=en_US).
- Keep in mind the possible scale of your use case. Microsites have an upper limit of 12,000 concurrent lead form submissions per minute. If you’re worried about exceeding this limit, reach out to your account executive.

- **[Create a Microsite](https://help.salesforce.com/s/articleView?id=experience.networks_microsites_create.htm&release=264.0.0&type=5)**  
    Create your microsite using the Microsite template and customize the existing components to fit your company needs. Microsites run on the Lightning Web Runtime (LWR) platform so you can create beautiful, efficient websites.
- **[Configure Microsite Layout and Create Navigation](https://help.salesforce.com/s/articleView?id=experience.networks_microsites_header.htm&release=264.0.0&type=5)**  
    The Header component, included with the Microsite template, includes theme settings and built-in navigation.
- **[How Do Experience Cloud Forms Connect to Marketing Cloud Engagement?](https://help.salesforce.com/s/articleView?id=experience.networks_marketing_cloud_form_data.htm&release=264.0.0&type=5)**  
    You can connect a microsite to a Marketing Cloud Engagement data extension using the Marketing Cloud Form component. Contact information is gathered from your Experience Cloud sites and then sent to Engagement. The data that is collected from your site is momentarily stored in the Salesforce Core infrastructure and then sent to your data extension. The data transferred this way is only stored in Salesforce Core infrastructure for as long as it takes to call Marketing Cloud Engagement API.
- **[Connect a Form Component to Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=experience.networks_marketing_cloud_form_setup.htm&release=264.0.0&type=5)**  
    Using the Marketing Cloud Form component, you can capture customer information from an Experience Cloud microsite and send it directly to a Marketing Cloud Engagement data extension. Built on the powerful LWR platform, this form component gives you the tools to easily collect contact information and the flexibility to store data where it best serves your company.
- **[Send Visitor Information to the Salesforce Lead Object](https://help.salesforce.com/s/articleView?id=experience.networks_microsites_lead_form.htm&release=264.0.0&type=5)**  
    Use the Lead Form component in the Microsite template to capture visitor information in your site and create a new Lead record in Salesforce.
- **[Capture Visitor Information with the Lead Form Component](https://help.salesforce.com/s/articleView?id=experience.networks_microsites_configure_lead_form.htm&release=264.0.0&type=5)**  
    After you finish setting up your Guest User profile and configuring the correct object access, navigate to Experience Builder to configure the Lead Form component.