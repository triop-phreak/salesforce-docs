---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98d24dd85d6b3c769365c20452b4a0f78483f176ba8360913bb0995fdd6e879c
title: Importing Records into Content Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_content_xml_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_content_xml_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 811db63d6144be1acfd3e716fb7879b838bae24ce91a35c3712a66e9dfbf7149
description: Import records from existing press releases, articles, or blogs into your site’s content lists. For example, if you have a blog that’s hosted elsewhere, you can export the blog’s posts and then import the contents to use in your site.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Importing Records into Content Lists

Import records from existing press releases, articles, or blogs into your site’s content lists. For example, if you have a blog that’s hosted elsewhere, you can export the blog’s posts and then import the contents to use in your site.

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
              <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>,
                and <strong>Unlimited</strong> Editions</p>
              <p style="margin-bottom:0;">Available (with limitations) in:
                <strong>Developer</strong> Edition
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42942e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42942e75 ">To build, edit, and manage Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42942e75 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role
                assigned at the site level</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Content lists and categories are currently available through a pilot program. For information on enabling content lists and categories for your organization, contact Salesforce.

To import records into a content list, you must first create an XML file that conforms to the format described in [Content List XML Format](https://help.salesforce.com/s/articleView?id=platform.siteforce_content_xml_format.htm&release=264.0.0&type=5 "To import records into a content list in Site.com Studio, you must create an XML file that consists of these elements.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

- Ensure that the field names in the XML file correspond to the field names in the content list, and that the field values correspond to the [content list’s field types](https://help.salesforce.com/s/articleView?id=platform.siteforce_content_fields.htm&release=264.0.0&type=5 "These field types are available to you when you create or edit a content list. You can add any combination of fields to a content list."). For example, if your content list has a required number field called Employee ID, the XML file must contain a corresponding `Employee ID` entry with a number value, such as `<field name="Employee ID">5228</field>`.
- The maximum file size you can upload is 50 MB.

To import an XML file:

1. On the Overview tab, open the content list that you want to import records into.
2. Click **Import Records**.
3. Browse to the XML file and click **Open**.
4. Click **Import**. A message is displayed to indicate whether the import was successful. Common reasons for failure include mismatched field types or special characters.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)
    
    Tip Special characters such as `<` and `&` are illegal in XML elements. To ensure any text values don’t cause a parser error, you can wrap them inside a `<![CDATA[Your text value]]>` section. For example:
    
    ```markup
    <field name="Title"><![CDATA[Company News & Highlights]]></field>
    ```

#### See Also

- [Sample Content List XML File](https://help.salesforce.com/s/articleView?id=platform.siteforce_content_xml_sample.htm&release=264.0.0&type=5 "This XML code makes up a sample XML file for importing records into a content list. In this case, the content list has two text fields called Title and Author, and a number field called Rank.")
- [Content List Field Properties](https://help.salesforce.com/s/articleView?id=platform.siteforce_content_field_props.htm&release=264.0.0&type=5 "When adding or editing fields in a content list, use the options in the Properties pane to control how the selected field functions.")
- [Add Records to a Content List](https://help.salesforce.com/s/articleView?id=platform.siteforce_content_add_records.htm&release=264.0.0&type=5 "After you've created a content list and added fields to it, you're ready to add content items.")