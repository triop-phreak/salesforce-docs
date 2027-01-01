---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 155b989ad03d5a17133c998ce5f72f13a39690c3532060dc5139b22babc2bc6b
title: Create a Custom Outbound Engagement Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outbound_engagement_create_custom_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outbound_engagement_create_custom_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be182125ba8ae16b0a7481d67202db2df16a0b7b20e6f1634ac7de4b914806a3
description: Create a custom outbound engagement template by selecting an existing flow or campaign, configuring template details, and defining where the template appears in your org. Optionally enable on-demand mode so that users can trigger communications directly from list views.
products:
  - Marketing Cloud Next
  - Loyalty Management
  - Cross Cloud
release: "264"
---
# Create a Custom Outbound Engagement Template

Create a custom outbound engagement template by selecting an existing flow or campaign, configuring template details, and defining where the template appears in your org. Optionally enable on-demand mode so that users can trigger communications directly from list views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Outbound Engagement.</td></tr></tbody></table>

- If you're creating a flow-based template, ensure that at least one active flow exists in your org.
- If you're creating a campaign-based template, ensure that the campaign has only one active flow associated with it.
- Purpose and Business Area are dynamic enums. Admins must add custom picklist values for these fields.

1. From the App Launcher, open **Outbound Engagement Templates**.
2. Click **Create** and select one of these options:
    - Build from scratch: Design a fully custom template by entering your own details, and selecting a flow or campaign. Use this option when you need complete control over the template's architecture and placement.
    - Use a prebuilt template: Start with an existing prebuilt template for user-triggered messaging. Filter available templates by Business Area and Purpose, then select one to customize. Use this option when you want a faster setup based on proven patterns.
3. To build a template from scratch, follow these steps:
    1. Enter the template details and click **Next**.
    2. Select a distribution engine.
        
        - To use a flow, select **Flow-Based**, and then select an active flow.
        - To use a campaign, select **Campaign-Based**, and then select a campaign that contains one active flow.
        - To let users send the communication from a list view, select **Let users run the flow manually** or **Let users run the campaign manually**, and then select the flow or campaign that users run.
    3. Click **Next**.
    4. Add one or more placements.
        
        - To make the template available from the Home page, select **Home Page**.
        - To make the template available from a record page, select **Record Page**, and then select an object.
        - For a manually run template, select **List Page**, and then select the object whose list view contains the Send Message action.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-outbound_engagement-264-0-0-production-enus/8c2c725e-0946-4487-89e6-72625504bb97/images/icon_note.png)
        
        Note
        
        You can add up to 10 placements to a template.
    5. Click **Done**.
4. To start with a prebuilt template, follow these steps:
    1. Select a **Business Area** and **Purpose** to filter the available templates.
    2. Browse or search the available templates and select one.
    3. Review the template details, including the associated flows and communication channels.
    4. Click **Done** to apply the template.

The custom template is created and listed in the Outbound Engagement Templates home page. You can verify and publish the templates to use in outbound engagements. If you configured multiple placements when building from scratch, a separate template record is created for each placement.

On a list-page placement, users select one or more records, select Send Message, select a template, complete the required sender and communication subscription details for the selected channels, and send the communication.