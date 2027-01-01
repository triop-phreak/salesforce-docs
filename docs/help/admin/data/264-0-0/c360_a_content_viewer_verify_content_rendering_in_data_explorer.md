---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 878e36b79e6b466b0bba90f5ea76a6fe0aee49e875ea18d661f2e9319ec08591
title: Verify Content Rendering in Data Explorer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_content_viewer_verify_content_rendering_in_data_explorer.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_verify_content_rendering_in_data_explorer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d10d056e63b8db509a07737545027c34343e5589da2938d4a04ca5f62409daa
description: Preview harmonized content in Content Viewer to verify that Data 360 ingested and harmonized it correctly.
products:
  - Data 360
release: "264"
---
# Verify Content Rendering in Data Explorer

Preview harmonized content in Content Viewer to verify that Data 360 ingested and harmonized it correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d236132e71">User Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236132e71 ">To view Data Cloud Data Explorer Content</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236132e71 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that Data 360 has ingested and harmonized the content. Content Viewer shows only harmonized content. See [Content and Knowledge Harmonization](https://help.salesforce.com/s/articleView?id=data.c360_a_harmonize_content_for_consistent_viewing.htm&type=5&language=en_US).

1. In Data 360, go to the **Data Explorer** tab.
2. Select a data space.
3. Select **Data Lake Object** as object type.
4. Search and select the relevant harmonized Data Model Object (DMO) associated with the UDMO you created when you set up your unstructured data connector. Harmonized UDMO names start with **harmonized**.
5. The list of files comprising the harmonized DMO that you select opens in a table view.
    1. Configure the columns of this table to view file attributes you're interested in as needed. To add or remove columns from your table view, click **Edit Columns** on the top right. Move any column from the left to the right to add it to your view, or from the right to the left to remove it from your view. For example, to include in your table view files in a specific language, make sure the **Language** clumn is on the right side, then find files in this language in the Language columns of the table.
    2. Filter the columns you’re interested in as needed. Click the filtering icon on the top right, and click **Add Filter** to select from the Field list the file attribute you’re interested in. For example, to get a filtered view of files authored by a specific user, select the Author filter under **Field**, select equals as the Operator, and enter the author’s username under Value.
6. Click **View** on the left side of any file row of the UDMO. You can now view and interact with the unstructured data directly within your application, in the Content Viewer. The Content Viewer presents content in a standard, consistent format regardless of its source, including images, tables, videos, and other elements. It is structured with several key sections to enhance user interaction and navigation.![The Content Viewer showing an article titled Choosing the Right Inverter for Your Solar Setup. Numbered callouts mark the table of contents on the left (1), the article title (2), a document heading (3), the date the document was last updated (4), and the View in Google Drive link (5).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/content_viewer.png)
    1. **Table of Contents (1)**: Indicates the location and hierarchy of the document or document section in its source system. Use the TOC to browse additional documents or sections in the current context.
    2. **Title (2)**: Indicates the title of the document or relevant section.
    3. **Document Headings – Hierarchy (3)**: Displays the content in a structured, clear format.
    4. **Metadata (4)**: Includes the date when the document was last updated.
    5. **View in Source (5)**: Allows you to view the full context of the current document in its source platform, for example, in the harmonized Google Drive.

Content Viewer opens a preview of the harmonized content. Confirm that the content, fields, and attachments appear as you expect. For more information, see [Content Harmonization Troubleshooting Guide](https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_troubleshooting_guide.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Content and Knowledge Harmonization](https://help.salesforce.com/s/articleView?id=data.c360_a_harmonize_content_for_consistent_viewing.htm&release=264.0.0&type=5 "Use Harmonization to transform knowledge articles and unstructured content ingested into Data 360. Harmonization normalizes and enriches content, resulting in a single harmonized schema suited for consistent rendering in the Content Viewer. Access the viewer through Data 360's Data Explorer or in Service Cloud's Enterprise Knowledge component.")
- [_Salesforce Help_: Configure Harmonization for Structured Data](https://help.salesforce.com/s/articleView?id=data.c360_a_configure_harmonization_for_structured_data.htm&release=264.0.0&type=5 "Use this workflow to configure harmonization for structured data such as Salesforce Knowledge.")
- [_Salesforce Help_: Configure Harmonization for Unstructured Content](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_content_harmonization.htm&release=264.0.0&type=5 "Use this workflow to create an unstructured content harmonization configuration for Data 360 content. The content must be ingested with a supported connector.")
- [_Salesforce Help_: Content Harmonization Troubleshooting Guide](https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_troubleshooting_guide.htm&release=264.0.0&type=5 "Tips for troubleshooting issues that can occur when you harmonize content in Data 360.")