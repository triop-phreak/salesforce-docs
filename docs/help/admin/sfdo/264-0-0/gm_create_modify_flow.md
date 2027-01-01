---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9d2a1a665d3b05484b875b75736350e864b6cab625524f80f2abf57e7efcc99
title: Create or Modify a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_create_modify_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_create_modify_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15aec243db9055fa5236c723642975b02ed61ab90ea86807a28b24ea95793171
description: Create a flow or modify the Create Application flow to suit your nonprofit organization’s needs.
products:
  - Nonprofit
release: "264"
---
# Create or Modify a Flow

Create a flow or modify the Create Application flow to suit your nonprofit organization’s needs.

- **[Create a New Flow](https://help.salesforce.com/s/articleView?id=sfdo.gm_create_modify_flow.htm&release=264.0.0&type=5)**  
    You may need to create a new flow. The Create Application and Submit Application flows are available as templates, and the Enhanced Application (Sample) is an example of a single page application, so you can experiment with creating your own flows without making changes to the active flows.
- **[Modify the Flow](https://help.salesforce.com/s/articleView?id=sfdo.gm_create_modify_flow.htm&release=264.0.0&type=5)**  
    Grants Management provides out-of-the-box flows, but certain steps may need to be added, updated, or removed to fit your process.

## Create a New Flow

You may need to create a new flow. The Create Application and Submit Application flows are available as templates, and the Enhanced Application (Sample) is an example of a single page application, so you can experiment with creating your own flows without making changes to the active flows.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/setup.png), then click **Setup**.
2. Enter Flows in the Quick Find box, then click **Flows**.
3. Click **New Flow**.
4. Select a template to use an existing flow or Screen Flow to start a new flow from scratch.
    
    ![Create a new flow with a template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/new_flow.png)
5. Click **Create**.

From here, build a flow tailored to your organization’s needs. We recommend reviewing [Build a Flow](https://help.salesforce.com/apex/htviewhelpdoc?id=flow_build.htm&language=en_US) in Salesforce Help for details on creating flows.

## Modify the Flow

Grants Management provides out-of-the-box flows, but certain steps may need to be added, updated, or removed to fit your process.

For example, you may need to make a simple change to an existing flow and add a URL to your website on the application screen in the Create Application flow. This is an easy addition to make to the existing flow.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/setup.png), then click **Setup**.
2. Enter Flows in the Quick Find box, then click **Flows**.
3. Select a Flow. For example, **Create Application**.
4. Double click **Screen: Fill out Application**.
5. Select **URL** from the Screen Components list, then drag it to the Create Application screen.
    
    ![Modify the URL component in the flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/modify_flow.png)
6. Update the Screen Components properties. For example, enter an API Name, such as URL, and a Value, such as [www.thehivefoundation.com](http://www.thehivefoundation.com) . The Screen Component properties vary depending on the component added.
7. Click **Done**.
8. Click **Save As**.