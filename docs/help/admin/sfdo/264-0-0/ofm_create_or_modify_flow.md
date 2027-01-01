---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41998b8187209f771fbd3f47cc92b143bebada7e9880730591add07fee3d6cff
title: Create or Modify a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ofm_create_or_modify_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_or_modify_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2507efcb9c8eaa96c63d8b5baea3058af17214b72d3c9d658fb103d305301d0
description: Create a flow or modify the Create Application flow to suit the needs of your nonprofit organization.
products:
  - Nonprofit
release: "264"
---
# Create or Modify a Flow

Create a flow or modify the Create Application flow to suit the needs of your nonprofit organization.

- **[Create a New Flow](https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_or_modify_flow.htm&release=264.0.0&type=5)**  
    You may need to create a new flow. The Create Application and Submit Application flows are available as templates, so you can experiment with creating your own flows without making changes to the active flows.
- **[Modify the Flow](https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_or_modify_flow.htm&release=264.0.0&type=5)**  
    Outbound Funds Module Fundseeker Starter Portal Template provides out-of-the-box flows, but certain steps may need to be added, updated, or removed to fit your process.

## Create a New Flow

You may need to create a new flow. The Create Application and Submit Application flows are available as templates, so you can experiment with creating your own flows without making changes to the active flows.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. Enter Flows in the Quick Find box, then click **Flows**.
3. Click **New Flow**.
4. Select a template to use an existing flow or Screen Flow to start a new flow from scratch.
    
    ![Create a new flow with a template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/new_flow.png)
5. Click **Create**.

From here, build a flow tailored to your organization’s needs. We recommend reviewing [Build a Flow](https://help.salesforce.com/apex/htviewhelpdoc?id=flow_build.htm&language=en_US) in Salesforce Help for details on creating flows.

## Modify the Flow

Outbound Funds Module Fundseeker Starter Portal Template provides out-of-the-box flows, but certain steps may need to be added, updated, or removed to fit your process.

For example, you may need to make a simple change to an existing flow and add a URL to your website on the application screen in the Create Application flow. This is an easy addition to make to the existing flow.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. Enter Flows in the Quick Find box, then click **Flows**.
3. Select a Flow. For example, **Create Application**.
4. Double click **Screen: Fill out Application**.
5. Select **URL** from the Screen Components list, then drag it to the Create Application screen.
    
    ![Modify the URL component in the flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/modify_flow.png)
6. Update the Screen Components properties. For example, enter an API Name, such as URL, and a Value, such as [www.grantwoodconservationcenter.org](http://www.grantwoodconservationcenter.org) . The Screen Component properties vary depending on the component added.
7. Click **Done**.
8. Click **Save As**.