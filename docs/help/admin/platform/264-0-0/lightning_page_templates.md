---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49bdaa6908bc24656d38fac5c355fb323c26f7d3c332f8339bd15a71ea84f0cb
title: Lightning Page Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_page_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_page_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fc84c45d8e89d24cb972eda6bd86b0037c85883c24a742a02871b1ed1144299
description: Lightning page templates are Lightning components that have been configured to serve as templates for custom Lightning pages. Page templates can support different form factors, such as desktop or phone. When you create a Lightning page in the Lightning App Builder, you can select a page template that matches the device you’re designing the page for.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Lightning Page Templates

Lightning page templates are Lightning components that have been configured to serve as templates for custom Lightning pages. Page templates can support different form factors, such as desktop or phone. When you create a Lightning page in the Lightning App Builder, you can select a page template that matches the device you’re designing the page for.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lightning App Builder available in: both Salesforce Classic and Lightning
            Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lightning Home and utility bar pages available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lightning app and record pages available in: both the Salesforce mobile app and
            Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Email application pane pages available in: both Salesforce Classic and
            Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Home page templates are desktop-only. Standard app page templates support both desktop and phone. Standard record page templates support both desktop and phone, except the pinned region templates, which are desktop only. If a form factor isn’t on the options list when you try to assign a Lightning page, then the page template doesn’t support it.

When working on a page in the Lightning App Builder, you can use the form factor switcher to preview what the page looks like on different devices that the template supports.

Custom Lightning page template components are supported for record pages, app pages, and Home pages. You can create custom page templates only in Aura. See [Create a Custom Lightning Page Template Component](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_template_component.htm) in the Lightning Aura Components Developer Guide.

When switching your Lightning record pages to a different template, keep these considerations in mind.

- You can’t switch to a template that supports a smaller scope of devices than the original template. For example, if you have a page using a template that supports both desktop and phone, you can’t switch the page to use a template that supports only phone or only desktop. When you choose to switch, the list of available templates reflects this rule and shows only the templates that you can switch to.
- If you switch to a page template that doesn’t support the form factor of a component on your page, that component is dropped from the page at run time.
- You can’t switch from a non-pinned region template to a pinned region template.