---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5ae7e9df109b6a4a401c88a1de6896acdf2e017e41c586d44ffbeef4a029f36
title: Custom Property Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_prop_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_prop_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84aee62dc1551ec7f8e0f4c1534fe98b5b2b2b06d6f7397dfb9e8d9757956302
description: Property types are available when designers or site administrators create site branding properties, site custom properties, widget branding properties, and widget custom properties.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Property Types

Property types are available when designers or site administrators create site branding properties, site custom properties, widget branding properties, and widget custom properties.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
              <strong>Unlimited</strong> Editions
            </p>
            <p style="margin-bottom:0;">Available (with limitations) in:
              <strong>Developer</strong> Edition
            </p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:28.000000000000004%">
        <col style="width:72%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222310e72">Property Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222310e75">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property Type" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e72 ">
            <samp class="parmname">Text</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e75 ">Lets users enter a
            text value.</td>

        </tr>
        <tr class="">
          <td data-label="Property Type" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e72 ">
            <samp class="parmname">Checkbox</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e75 ">Lets users set a true
            (selected) or false (deselected) value.</td>

        </tr>
        <tr class="">
          <td data-label="Property Type" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e72 ">
            <samp class="parmname">Color</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e75 ">Lets users specify a
            color, either by selecting one from the color picker or by entering a
            hexadecimal value, such as <kbd>#333333</kbd>.</td>

        </tr>
        <tr class="">
          <td data-label="Property Type" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e72 ">
            <samp class="parmname">Image</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e75 ">Lets users specify an
            image, either by browsing to a site image, uploading a new image, or
            entering the URL to an image.</td>

        </tr>
        <tr class="">
          <td data-label="Property Type" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e72 ">
            <samp class="parmname">HTML</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e75 ">Lets users enter an
            HTML value.</td>

        </tr>
        <tr class="">
          <td data-label="Property Type" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e72 ">
            <samp class="parmname">Units</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e75 ">Lets users enter a
            measurement, such as pixels, percentage, or em—for example,
            <kbd>5px</kbd>.
          </td>

        </tr>
        <tr class="">
          <td data-label="Property Type" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e72 ">
            <samp class="parmname">Picklist</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e75 ">
            <p>Lets users select a
              value from a list you define.</p>
            <p>To add items to the picklist, create a
              comma-delimited list of options, where each option has a label and a
              value—for example, <kbd>Label 1:Value 1, Label 2:Value
                2</kbd>. If you don't add a value for an option, the label
              is used as the value by default.</p>
            <p style="margin-bottom:0;">To define a default picklist
              selection, use the format
              <var>label:value:default</var>—for example,
              <kbd>Small:S:default, Large:L</kbd>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property Type" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e72 ">
            <samp class="parmname">Font</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d222310e75 ">Lets users select a
            font.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Add Custom Properties to Page Templates or Widgets](https://help.salesforce.com/s/articleView?id=platform.siteforce_widget_properties_add.htm&release=264.0.0&type=5 "When you create a page template or a widget, you can add custom properties to it and specify the value and type of each property.")
- [Create Custom Site Properties](https://help.salesforce.com/s/articleView?id=platform.siteforce_custom_prop_create.htm&release=264.0.0&type=5 "You can quickly create Custom Properties that can be reused by editors of your site.")
- [Creating Branding Properties](https://help.salesforce.com/s/articleView?id=platform.siteforce_branding_create.htm&release=264.0.0&type=5 "With branding , you can quickly create style properties that can be reused by editors of your site.")