---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d7ddec87311852f4906e251bf21827c5abadbe582398e1063571d3a65a11287
title: Dynamic Highlights Panel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/dynamic_highlights_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.dynamic_highlights_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 808551637131df6f09b62e7ebb1e9f58e0ffd85eeeaedcb513f6c49099e2e88f
description: The Dynamic Highlights Panel component displays up to 12 key record fields, which are configured in Lightning App Builder. The Dynamic Highlights Panel is responsive. When you change the size of your browser window, your information stays visible and wraps instead of being truncated.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Dynamic Highlights Panel

The Dynamic Highlights Panel component displays up to 12 key record fields, which are configured in Lightning App Builder. The Dynamic Highlights Panel is responsive. When you change the size of your browser window, your information stays visible and wraps instead of being truncated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning
            Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

The Dynamic Highlights Panel is a container for fields, just like a Field Section. You can find it on the Fields tab in the Lightning App Builder.

![Dynamic Highlights Panel in the Fields tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lab_dynamic_highlights_panel.png)

When you add the Dynamic Highlights Panel to the canvas, a Primary Field value is preset to the object’s Name field. You can change the Primary Field value in the property pane. If no secondary fields are added to the panel, the panel displays collapsed in runtime.

You can use visibility rules to show and hide fields in the panel. You can also apply conditional formatting to fields in the panel to make them stand out and help users quickly identify the most relevant information on the page.

You can also customize the actions that appear in the panel. The Dynamic Highlights Panel is supported for all LWC-enabled objects. For a list of LWC-enabled objects, see [LWC Migration for Record Home Pages](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/migrate_lwc).

The Dynamic Highlights Panel must be enabled for mobile before your mobile users can see it on record pages. You can enable the panel on the Salesforce Mobile App page in Setup.

When you enable **Dynamic Actions on Mobile**, some visibility rules may not work on standard objects as expected. Enable the **Dynamic Forms and Dynamic Highlights Panel on Mobile** setting at the same time. Enabling both settings ensures record pages on mobile use the latest LWC-based Lightning page technology, which provides improved support for visibility rules.

The Dynamic Highlights Panel uses dynamic actions by default. Actions on pages that use the panel can come from different places based on how and where actions are configured and whether Dynamic Actions on Mobile is enabled.

- If [Dynamic Actions on Mobile](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_action.htm&release=264.0.0&type=5 "With dynamic actions, you can add flexibility and control to actions on your record pages. Assign dynamic actions in the Lightning App Builder instead of in the page layout editor, and then apply filters to control when and where actions are visible to users.") isn’t enabled for your org, desktop and mobile users viewing a page with the Dynamic Highlights Panel see the actions configured inside the Dynamic Highlights Panel. If the Dynamic Highlights Panel has no actions configured, desktop and mobile users see actions from the page layout. You can enable Dynamic Actions on Mobile from the Salesforce Mobile App page in Setup.
- If Dynamic Actions on Mobile is enabled for your org, a checkbox appears in the page properties on record pages in Lightning App Builder.
    
    ![Checkbox to enable page-level dynamic actions for the Salesforce mobile app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/dynamic-actions-mobile-page-level.png)
    
    If you don't select the checkbox, mobile and desktop users see the actions from the Dynamic Highlights Panel, if configured, and from the page layout if not configured.
    
    When this option is selected, the page-level actions you configure in the page properties pane take precedence on mobile over all other actions on the page, including those configured in the Dynamic Highlights Panel, the Highlights Panel, or from the page layout.

#### See Also

- [Dynamic Highlights Panel Considerations and Limitations](https://help.salesforce.com/s/articleView?id=platform.dynamic_highlights_panel_considerations.htm&release=264.0.0&type=5 "Keep these considerations and limitations in mind when using the Dynamic Highlights Panel.")
- [Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&release=264.0.0&type=5 "The Lightning App Builder is a point-and-click tool that makes it easy to create custom pages for the Salesforce mobile app and Lightning Experience, giving your users what they need all in one place. The Lightning App Builder is also a one-stop shop for configuring Lightning apps.")
- [Conditional Field Formatting in Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.conditional_formatting_overview.htm&release=264.0.0&type=5 "Make a field stand out by adding special formatting based on rules and criteria you provide, so that end users can quickly identify the most relevant information on a record page. You can apply conditional formatting to almost any field on a Dynamic Forms-enabled page, including the fields in the Dynamic Highlights Panel component.")
- [Visibility Rules on Lightning Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_visibility.htm&release=264.0.0&type=5 "Control when a component appears on a Lightning page by adding filter conditions and logic to its properties in the Lightning App Builder. For example, you can construct a filter that causes a rich text component on an opportunity page to display when the opportunity’s amount is greater than or equal to US$1 million.")