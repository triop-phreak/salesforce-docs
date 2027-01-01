---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0affaaa1941b0cb9b6cba82d7edccfb08e6740ba377159429874bd7a532c2f40
title: Create a Data Stream with TotalConnect in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_tc_uploading.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_uploading.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd1fb23f076bef4817f2d78ebd36a452e774b64ebf361089fc877e6714bbbaef
description: You can upload data manually, automatically using FTP, or an email address, or by scheduling an update with a technical vendor.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Data Stream with TotalConnect in Marketing Cloud Intelligence

You can upload data manually, automatically using FTP, or an email address, or by scheduling an update with a technical vendor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68851e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68851e38 ">To upload data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68851e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

When uploading data, be aware of the data limits:

- Direct upload—40 MB / 15 million rows (subsequent)
- Email—30 МB / 15 million rows (subsequent)
- Import—500 GB / 15 million rows (subsequent)
- FTP—500 GB / 15 million rows (subsequent)
- The timeout for a file retrieval from the provider is 55 minutes
- The timeout for the file processing is 120 minutes

1. From the **Connect & Mix** tab, select **Data Streams**, and then **Data Streams List**.
2. Click **Add New**.
3. Click **TotalConnect**.
4. To upload a file, drag it to the center of the page.
5. To use a technical vendor, select the technical vendor from the list.
6. To use a template, click **Use Template**.

After the data uploads, a preview screen appears. For information about viewing the source data and how to change it, see [Preview Source Data in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_preview.htm&release=264.0.0&type=5 "After you upload your data with TotalConnect, a preview of your source data lets you see how Marketing Cloud Intelligence reads the raw data, including fields and their types. The table reflects all the fields (columns) from your source file. Each field is defined with a type—text, number, or date—and you change the type if needed. You can also change the date format.")