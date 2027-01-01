---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3059d17cde16e558b505d60f477e32d26fb2f5c83f4ef8745fdac3756ce65a6d
title: Content List Field Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_content_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_content_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84e3f5176986457a51b462124c49380989de1fc9d8a9833f53d13c979db45c81
description: These field types are available to you when you create or edit a content list. You can add any combination of fields to a content list.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Content List Field Types

These field types are available to you when you create or edit a content list. You can add any combination of fields to a content list.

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
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Content lists and categories are currently available through a pilot program. For information on enabling content lists and categories for your organization, contact Salesforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:38.5%">
          <col style="width:61.5%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34005e78">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34005e81">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Checkbox</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">
              <p>Lets users set a true (selected) or false (deselected) value.To
                <a href="https://help.salesforce.com/s/articleView?id=platform.siteforce_content_xml_import.htm&amp;release=264.0.0&amp;type=5" title="Import records from existing press releases, articles, or blogs into your site’s content lists. For example, if you have a blog that’s hosted elsewhere, you can export the blog’s posts and then import the contents to use in your site.">import records</a> that have a checkbox
                field, you can use the following values:
              </p>
              <ul>
                <li>True values (case insensitive): <code>yes</code>, <code>y</code>,
                  <code>true</code>, <code>on</code>, <code>1</code>
                </li>
                <li>False values (case insensitive): <code>no</code>, <code>n</code>,
                  <code>false</code>, <code>off</code>, <code>0</code>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">Lets users pick a date from a popup calendar, or enter a date in
              the format <var>MM/DD/YYYY</var>.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Date and Time</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">Lets users pick a date and time from a popup calendar, or enter a
              data and time in the format <var>MM/DD/YYYY
                HH:MM:SS</var>.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Time</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">Lets users pick a time from a popup calendar, or enter a time in
              the format <var>HH:MM:SS</var>.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Email</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">Lets users enter a valid email address.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Number</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">Lets users enter any number. Any leading zeros are
              removed.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Phone</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">
              <p>Lets users enter a phone number using the following formats:</p>
              <ul>
                <li>1555-555-5555</li>
                <li>1-555-555-5555</li>
                <li>15555555555</li>
                <li>(555)-555-5555</li>
                <li>555-555-5555</li>
                <li>5555555555</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Picklist</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">Lets users select a value from a list you define in the <a href="https://help.salesforce.com/s/articleView?id=platform.siteforce_content_field_props.htm&amp;release=264.0.0&amp;type=5" title="When adding or editing fields in a content list, use the options in the Properties pane to control how the selected field functions.">Properties pane</a>. To <a href="https://help.salesforce.com/s/articleView?id=platform.siteforce_content_xml_import.htm&amp;release=264.0.0&amp;type=5" title="Import records from existing press releases, articles, or blogs into your site’s content lists. For example, if you have a blog that’s hosted elsewhere, you can export the blog’s posts and then import the contents to use in your site.">import records</a> that have picklist
              fields, separate picklist values by a comma.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Multi-select Picklist</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">Lets users select one or more values from a list you define in
              the <a href="https://help.salesforce.com/s/articleView?id=platform.siteforce_content_field_props.htm&amp;release=264.0.0&amp;type=5" title="When adding or editing fields in a content list, use the options in the Properties pane to control how the selected field functions.">Properties pane</a>. To <a href="https://help.salesforce.com/s/articleView?id=platform.siteforce_content_xml_import.htm&amp;release=264.0.0&amp;type=5" title="Import records from existing press releases, articles, or blogs into your site’s content lists. For example, if you have a blog that’s hosted elsewhere, you can export the blog’s posts and then import the contents to use in your site.">import records</a> that have multi-select
              picklist fields, separate picklist values by a comma.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Text</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">Lets user enter any combination of letters, numbers, or symbols,
              up to 255 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Text Area</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">Lets users enter up to 32,768 characters that display on separate
              lines.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Rich Text Area</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">Lets users format text, create bulleted and numbered lists,
              change paragraph indentation, and add images and hyperlinks. The
              maximum field size is 32,768 characters, inclusive of all
              formatting.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">URL</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">Lets users enter up to 255 characters of any valid website
              address. Must begin with <samp class="filepath">http://</samp> or
              <samp class="filepath">https://</samp>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e78 ">
              <samp class="parmname">Category</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34005e81 ">If you’ve <a href="https://help.salesforce.com/s/articleView?id=platform.siteforce_category_create.htm&amp;release=264.0.0&amp;type=5" title="Categories let you create groups of terms that you can use to classify the items in your site's content lists.">created categories</a>, lets users select one or
              more terms from the category you specify. To <a href="https://help.salesforce.com/s/articleView?id=platform.siteforce_content_xml_import.htm&amp;release=264.0.0&amp;type=5" title="Import records from existing press releases, articles, or blogs into your site’s content lists. For example, if you have a blog that’s hosted elsewhere, you can export the blog’s posts and then import the contents to use in your site.">import records</a> that have a category field,
              separate category terms by a comma.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note By default, every content list also includes an ID field that contains a unique, automatically-generated ID for each record. The ID field is only visible when working with data-bound page elements, such as data repeaters or data tables.

#### See Also

- [Adding and Editing Content List Fields](https://help.salesforce.com/s/articleView?id=platform.siteforce_content_fields_edit.htm&release=264.0.0&type=5 "As a site administrator or designer, you can add fields to a content list and edit field properties to suit your needs.")
- [Add Records to a Content List](https://help.salesforce.com/s/articleView?id=platform.siteforce_content_add_records.htm&release=264.0.0&type=5 "After you've created a content list and added fields to it, you're ready to add content items.")
- [Understanding the Content List's Editing View](https://help.salesforce.com/s/articleView?id=platform.siteforce_content_edit.htm&release=264.0.0&type=5 "When editing a content list, you can add and edit fields, and create and manage records all in one place.")