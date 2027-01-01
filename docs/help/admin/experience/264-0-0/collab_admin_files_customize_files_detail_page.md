---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a4933e814831ae1b5f1b3a688dc0b468f7b41037e074ff4cfda5fd11d436fa2
title: Customize the Files Detail Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_files_customize_files_detail_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_files_customize_files_detail_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a625420bc55171040d8f2327577a8325a8bea88e8c0353447d71c0165a298017
description: In Lightning Experience, you can customize the fields and layout of the Files detail page. Use record types to customize the layouts of different record types, and tailor the data you capture based on the file type. Choose from standard fields to show when the file was last updated, file size, file type, and more. Create custom fields and buttons to track metadata that’s specific to your business, to use in validation rules, and to provide data for searches and reports. Use record types to customize the page layouts of different file record types.
products:
  - Experiences
release: "264"
---
# Customize the Files Detail Page

In Lightning Experience, you can customize the fields and layout of the Files detail page. Use record types to customize the layouts of different record types, and tailor the data you capture based on the file type. Choose from standard fields to show when the file was last updated, file size, file type, and more. Create custom fields and buttons to track metadata that’s specific to your business, to use in validation rules, and to provide data for searches and reports. Use record types to customize the page layouts of different file record types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To see the Files Detail Page, set up at least one custom record type (in addition to General, the default type).

1. From Setup, enter Object Manager in the Quick Find box, and click **Object Manager**.
2. In the Object Manager, click **Content Version**, then click **Page Layouts**.
3. Create a new page layout or open the existing page layout that you use for the **Edit File Details** page.

These check boxes can be added to the page layout of the edit file detail page:

- **Add File Privacy on Records to Edit File Details Layout** Lets file owners control the visibility of files attached to records.
- **Prevent Others from Sharing and Unsharing a File**Lets file owners prevent others from sharing and unsharing their file. (Checking this box doesn’t affect existing shares of a file.)

The custom layout displays when users view or edit file details from the actions arrow on Files home, or edit file details from a file preview. However, from the files related list on a record, clicking **Edit File Details** displays the default file detail page instead of the custom layout. To see the custom file detail page layout on a file attached to a record, click the file title to open the file preview, and then click **Edit File Details**.

From the Content Version object in Object Manager, you can also:

- Create custom fields and buttons to track metadata to use in validation rules and provide data for searches and reports.
- Create validation rules for files added to libraries, records, and Files home. By requiring users to follow naming conventions or fill in mandatory fields, you can improve the quality of the data and metadata in your org.