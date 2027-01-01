---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fb3961886bbb70535b8219f00ffcb55417672134fb4645c2976b6108fcc059e
title: Connect Amazon S3 Files to Tableau Next Workspaces (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_S3_beta.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_S3_beta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13851cc0618ba07cfad121645e83b46493fa06774405eaa4851c0e8d3e28059c
description: Optimize your data workflows by connecting Amazon S3 cloud storage directly with Tableau Next environments. The Amazon S3 connector (Beta) enables you to browse S3 buckets, locate datasets, and generate Data Lake Objects (DLOs) directly within Tableau Next workspaces.
products:
  - Tableau Next
release: "264"
---
# Connect Amazon S3 Files to Tableau Next Workspaces (Beta)

Optimize your data workflows by connecting Amazon S3 cloud storage directly with Tableau Next environments. The Amazon S3 connector (Beta) enables you to browse S3 buckets, locate datasets, and generate Data Lake Objects (DLOs) directly within Tableau Next workspaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Amazon S3 Connector is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Create an Amazon S3 Connection

Before connecting to Amazon S3, ensure you have your S3 bucket name, optional parent directory path, and AWS access credentials ready.

- In your Tableau Next workspace, click **Add** and select **Data**.
- Under Create New, click the **From Connector** tab.
- Select the **Amazon S3** tile, and click **Continue**.
- In the Amazon S3 configuration window, enter the following details then click **Sign In**:
    
     
    | Property | Description |
    | --- | --- |
    | Connection Name | Enter a descriptive name for your connection. |
    | Bucket Name | Enter the target Amazon S3 bucket name. |
    | Parent Directory | Enter a specific folder path to restrict or start navigation within a subfolder. Enter “/” if you want the directory to be blank. |
    | AWS Region | (Optional) Enter the AWS region where your bucket is hosted. |
    | AWS Access Key | Enter your AWS Access Key ID |
    | AWS Secret Access Key | Enter your AWS Secret Access Key. |

File and Navigation Constraints

When working with S3 connector directories in your workspace, keep the following navigation behaviors and file interactions in mind:

 
| Constraint | Description |
| --- | --- |
| Directory Navigation | Folders listed in the center panel display contents visually but cannot be opened directly from the main view. Expand the folder hierarchy using the left navigation tree to view nested subfolders and files. |
| Supported File Types | While non-CSV files, such as .PDF or .PNG, appear in the file list, only .CSV files can be selected or converted into Data Lake Objects. |
| File Previews | File content previews are currently unavailable. Use the Quick Action menu to interact with supported CSV assets directly. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note CSV files are subject to a 200 MB size limit and a maximum of 1,050 columns. Across CSV and all other file formats, up to 1,050 total columns are supported, with no more than 800 columns belonging to the same data type.

Locate Files and Filter Views

Use targeted search scope and display filters to manage large S3 bucket structures quickly:

 
| Feature | Description |
| --- | --- |
| Scoped Search | Search queries automatically inherit your current directory level (bucket or specific subfolder). To narrow search results, select a target folder in the navigation tree before entering your query into the search bar. |
| Filter Viewable Items: | Click the filter icon in the upper-right corner to toggle between displaying **All File/Folder Names** and displaying **DLO only** assets. |