---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8d1b367e21ff9380effd38b02d2d0febc6126143f5a7dfabbf5faa5fd26ddd3
title: Deciding When to Use Lightning App Builder or the Page Layout Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_pages_or_page_layouts_when_to_choose.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_pages_or_page_layouts_when_to_choose.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ade0f081aeb6cc9286700cad8a061ed6d4d0cd9c559a9e03356aed3488318d0d
description: The Lightning App Builder helps you customize Lightning Experience pages. The page layout editor helps you customize Salesforce Classic record page layouts and some aspects of Lightning pages, depending on the page's configuration. Each tool has its own unique capabilities. To help you decide when to use one tool instead of the other, review the uses each one supports.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Deciding When to Use Lightning App Builder or the Page Layout Editor

The Lightning App Builder helps you customize Lightning Experience pages. The page layout editor helps you customize Salesforce Classic record page layouts and some aspects of Lightning pages, depending on the page's configuration. Each tool has its own unique capabilities. To help you decide when to use one tool instead of the other, review the uses each one supports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Page layouts are available in: All Editions</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Lightning App Builder is available in: </p>
            <p style="margin-bottom:0;"><strong>Group</strong>, <strong>Essentials</strong>,
              <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

To determine which tool is better suited for you, consider whether you're working in Salesforce Classic or Lightning Experience. If the answer is Salesforce Classic, then the page layout editor is the right tool for you. Lightning App Builder can customize only Lightning record pages, not Classic record pages.

If you’re in Lightning Experience, the next thing to consider is how the fields on the record page are being delivered. For example, let's say you’re on an object record page, and you want to reorder or change the fields that appear on the page. You go to Setup (![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/admin_setup_gear_icon.png)) and select **Edit Page**, and the record page opens in the Lightning App Builder. Take a close look at where the record fields are located on the page.

- If the page uses the Record Detail component to show record fields, those fields come from the object’s page layout in one big block. The only way to adjust the presence or placement of the fields inside a Record Detail component is by using the [page layout editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&release=264.0.0&type=5 "Tailor your page layouts to the needs of your users with the enhanced page layout editor. Add, remove, or reorder actions, buttons, fields, and sections on a record’s detail page.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note If you select the Record Detail component on the Lightning App Builder canvas, you see an option in the component properties to upgrade the page to use [Dynamic Forms](https://help.salesforce.com/s/articleView?id=platform.dynamic_forms_overview.htm&release=264.0.0&type=5 "The more fields that there are on your page layout, the more that the Record Detail component becomes a monolithic block of fields that you can’t customize. With Dynamic Forms, you can migrate the fields and sections from your page layout to individual components in Lightning App Builder. Then you can configure them the same way as the other components on the page - spreading them out across multiple columns and tabs, and dynamically showing and hiding them based on record data, user details, and device type, so that your users get only the fields and sections that they want.") instead. By upgrading to Dynamic Forms you can manage the record fields right inside the Lightning App Builder.
- If the page uses Dynamic Forms, where the record fields are present as individual components on the canvas, then you can adjust them right in the Lightning App Builder without having to go to the page layout.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121149e129">When You Want To...</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d121149e132">Page Layouts</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d121149e135">Lightning Record Pages</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 "><a href="https://help.salesforce.com/s/articleView?id=platform.lightning_page_performance.htm&amp;release=264.0.0&amp;type=5" title="Several factors can negatively affect your Lightning page’s performance at runtime. For example, your users can run into page performance issues if they aren’t using the latest version of a Salesforce recommended browser to view the page. Some factors you can control, and others you can’t. Here are some ways you can improve performance while configuring your page in the Lightning App Builder.">Get real-time page performance
              feedback</a></td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 ">—</td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">Support non-LWC-enabled objects</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Page layouts"></span></td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 ">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span>
            </p>
            <p style="margin-bottom:0;">Some dynamic features of Lightning record pages, such as Dynamic Forms, aren’t
              supported on non-LWC-enabled object record pages. For a list of LWC-enabled objects,
              see <a href="https://developer.salesforce.com/docs/component-library/documentation/en/lwc/migrate_lwc" target="_blank">LWC Migration for Record
                Home Pages</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">Set page visibility based on record type or user profile</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Page layouts"></span></td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">Set page visibility based on app</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 ">—</td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">Set page visibility based on form factor (desktop or phone)</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 ">—</td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=platform.lightning_page_templates.htm&amp;release=264.0.0&amp;type=5" title="Lightning page templates are Lightning components that have been configured to serve as templates for custom Lightning pages. Page templates can support different form factors, such as desktop or phone. When you create a Lightning page in the Lightning App Builder, you can select a page template that matches the device you’re designing the page for.">Customize page structure using standard
                templates</a></p>
            <p style="margin-bottom:0;">Some dynamic features of Lightning record pages, such as Dynamic
              Forms, aren’t supported with custom page templates.</p>
          </td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 ">—</td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 "><a href="https://help.salesforce.com/s/articleView?id=platform.dynamic_forms_overview.htm&amp;release=264.0.0&amp;type=5" title="The more fields that there are on your page layout, the more that the Record Detail component becomes a monolithic block of fields that you can’t customize. With Dynamic Forms, you can migrate the fields and sections from your page layout to individual components in Lightning App Builder. Then you can configure them the same way as the other components on the page - spreading them out across multiple columns and tabs, and dynamically showing and hiding them based on record data, user details, and device type, so that your users get only the fields and sections that they want.">Put page elements such as related lists,
              record fields, and highlights anywhere on a page</a></td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 ">—</td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 "><a href="https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_custom.htm&amp;release=264.0.0&amp;type=5" title="The Lightning App Builder supports custom Lightning components that you create either with Aura or Lightning web components (LWC).">Add custom Lightning
              components</a> (LWC and Aura)</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 ">—</td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 "><a href="https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&amp;release=264.0.0&amp;type=5" title="With the Lightning App Builder, you can create, update, delete, and change the order of tabs and tab sets on record, app, and Home pages in Lightning Experience. Configure the tabs that your users see, name them whatever you like, and add components to each tab.">Spread page
              elements across multiple tabs</a></td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 ">—</td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">Hide section headers and collapse the space between two sections</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Page layouts"></span></td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 ">—</td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 "><a href="https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_visibility.htm&amp;release=264.0.0&amp;type=5" title="Control when a component appears on a Lightning page by adding filter conditions and logic to its properties in the Lightning App Builder. For example, you can construct a filter that causes a rich text component on an opportunity page to display when the opportunity’s amount is greater than or equal to US$1 million.">Show or hide individual
              fields and page elements based on criteria you set</a></td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 ">—</td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">Add blank spaces to align fields</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Page layouts"></span></td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">Make fields required or read-only</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Page layouts"></span></td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 "><a href="https://help.salesforce.com/s/articleView?id=platform.dynamic_forms_spanning_fields.htm&amp;release=264.0.0&amp;type=5" title="Drill into lookup relationship fields from the component palette on Dynamic Forms-enabled pages in the Lightning App Builder, and access fields from related objects. Drag the cross-object fields onto your record page to display relevant data from related objects.">Add cross-object
              fields</a></td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 ">—</td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 "><a href="https://help.salesforce.com/s/articleView?id=platform.conditional_formatting_create.htm&amp;release=264.0.0&amp;type=5" title="Give fields on Dynamic Forms-enabled pages custom icons and colors that can appear, disappear, and change color based on the rules you create.">Add conditional formatting to
              record fields</a></td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 ">—</td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">Display fields in two columns in narrow regions</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Page layouts"></span></td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 ">—</td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">
            <p>Indicate which fields can be inline-edited in object home list views </p>
            <p style="margin-bottom:0;">To
              support inline edit, a field must be present on at least one page layout, and that
              page layout must be assigned to the user's profile.</p>
          </td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Page layouts"></span></td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 ">—</td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">Customize actions and fields in the Highlights Panel</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Page layouts"></span></td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">Customize the buttons and actions that appear on the page</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Page layouts"></span></td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">Add or remove related lists</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Page layouts"></span></td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 ">Customize related list columns and buttons</td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Page layouts"></span></td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 ">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Lightning record pages"></span></p>
            <p style="margin-bottom:0;">You can use the Dynamic Related Lists component in the Lightning App
              Builder to add, remove, and reorder related list columns, and to add related list
              buttons. Not all related lists are supported for use with Dynamic Related Lists,
              however. See <a href="https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_related_list.htm&amp;type=5&amp;language=en_US" target="_blank">Create Dynamic Related Lists
                in Lightning App Builder</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="When You Want To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d121149e129 "><a href="https://help.salesforce.com/s/articleView?id=platform.defining_custom_links.htm&amp;release=264.0.0&amp;type=5" title="Define the action that occurs when a user clicks a custom button or link. Custom buttons and links can streamline actions within Salesforce or integrate Salesforce data with external URLs, applications, or systems.">Add custom links</a></td>

          <td data-label="Page Layouts" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e132 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/checkmark.png" alt="Page layouts"></span></td>

          <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d121149e135 ">—</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Dynamic Highlights Panel](https://help.salesforce.com/s/articleView?id=platform.dynamic_highlights_panel.htm&release=264.0.0&type=5 "The Dynamic Highlights Panel component displays up to 12 key record fields, which are configured in Lightning App Builder. The Dynamic Highlights Panel is responsive. When you change the size of your browser window, your information stays visible and wraps instead of being truncated.")
- [Align Fields Horizontally in Dynamic Form Field Sections](https://help.salesforce.com/s/articleView?id=platform.dynamic_forms_align_fields_horizonally.htm&release=264.0.0&type=5 "Control field alignment across columns by using the Align fields horizontally property on Dynamic Forms Field Section components. This property prevents fields in multicolumn Field Sections from collapsing upward when there’s a gap due to differences in field heights. Fields remain horizontally aligned with their neighbors in the same row.")