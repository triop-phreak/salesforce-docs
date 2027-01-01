---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56403c8d53e1375a496b5c594aed0b0a4bd8861997c3dbb3ea582854cc1003de
title: Considerations for Using the Original Page Layout Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_layoutcustomize_ple_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_ple_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d08c83f2059f279e826d2d16db6d51cc492cc56c1a2469b5b2780dc64cfc4e8
description: When working with the Original Page Layout Editor in Salesforce Classic, keep these considerations in mind.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Considerations for Using the Original Page Layout Editor

When working with the Original Page Layout Editor in Salesforce Classic, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

- When customizing page layouts for tasks, you can select these save options to appear when users create or edit a task. These options aren’t available when user control over task assignment notifications is enabled.
    - **Show Task Email Notification checkbox**—Displays the **Send Notification Email** checkbox when users create or edit a task.
    - **Select Task Email Notification checkbox by default**—Selects the **Send Notification Email** checkbox by default when users create or edit a task. A user's personal preference for defaulting the state of the checkbox takes precedence over the org-wide setting.
- When customizing page layouts for cases, you can select these save options to appear when users create or edit a case. These options aren’t available when user control over case assignment notifications is enabled.
    - **Show on edit page Case Assignment checkbox**—Displays the **Assign using active assignment rules** checkbox when users create or edit a case.
    - **Default Case Assignment checkbox**—Automatically runs case assignment rules.
        
        If both **Show on edit page** and **Select by default** are selected, the assignment checkbox is selected by default, but users can deselect it to override the assignment rule.
    - **Show Case Email Notification checkbox**—Displays the **Send Notification Email** checkbox when users create or edit a case.
    - **Select Case Email Notification checkbox by default**—Selects the **Send Notification Email** checkbox by default when users create or edit a case.
- Page layouts for the user object only include custom fields, custom links, s-controls, and Visualforce pages. Tagging, related lists, custom buttons, and standard field customizations are _not_ included on page layouts for the user object. Also, field-level security is available only for custom fields on the user object.
- You can define mini page layouts for the user object; however, you can’t add standard fields or related lists. Also, a customized mini page layout won’t display in the Agent console.
- Users can import values into a field only if they have read and edit access. User permissions, page layout assignments, and field-level security settings determine field access.
- In Personal, Contact Manager, and Group Editions, page layouts control which fields users can access in related lists, list views, reports, Connect Offline, email and mail merge templates, custom links, and when synchronizing data. In Professional, Enterprise, Unlimited, Performance, and Developer Editions, this access is controlled by field-level security.
- In Professional, Enterprise, Unlimited, Performance, and Developer Edition, individual users can customize which tabs and related lists display for their personal use.
- When editing a person account page layout, if you add Shipping Address next to Billing Address in the Address Information section, a link displays on the person account edit page that allows you to copy the billing address to the shipping address. Also, an equivalent link appears if you add Other Address to the Address Information section.
- Some items can only be moved to certain sections on the page layout. For example, you can drag a custom s-control to any field section on the page layout but not a related list section or button section.
- Create the appropriate buttons before editing your page layout. For example, create an account custom button for the detail page and a contact custom list button before putting them both on an account page layout.
- If you use the original page layout editor to view a page layout that was created in the new page layout editor, the original page layout editor will show any blank spaces you added. You can’t move or add blank spaces in the original page layout editor, but you can remove them by dragging them to the box on the right.

#### See Also

- [Customize Page Layouts with the Original Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_ple.htm&release=264.0.0&type=5 "Use the original page layout editor to customize page layouts in Salesforce, the Self-Service Portal, and the Salesforce Customer Portal.")