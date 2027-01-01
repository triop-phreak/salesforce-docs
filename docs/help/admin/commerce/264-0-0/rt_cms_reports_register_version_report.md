---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ea6424130675f4963b5a064f3fcf475e83ebae7407b9ff65cd0ae8986894fed
title: View Register Version Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_reports_register_version_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_register_version_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 256480858893217735db15cef76fcf6fb6a50faa6ac7ecc761889c280f37faf5
description: Review what versions your registers are on by country, store, and register in Retail Cloud CMS. See how a new version works, or find out if you're on an unsupported version.
products:
  - Commerce
release: "264"
---
# View Register Version Report

Review what versions your registers are on by country, store, and register in Retail Cloud CMS. See how a new version works, or find out if you're on an unsupported version.

## Configure Point of Sale to Access Register Version Report

View register version status across your regions in the Reporting and Analytics section.

1. Go to **Store Management > Reporting and Analytics > Register Version Report**.
2. You will see the first report that shows your register version status across your regions.
3. (Optional) To see detailed information at the store ID level, select **View** under **View by Store ID**.
4. (Optional) To see a store's full register information, select **View > View by Active Register**.
5. (Optional) All reports can be downloaded via Download CSV in the upper right.
6. The navigational breadcrumbs make it easy to move among reports.
7. The data pulled into the report is the current status as of 12 AM UTC on the day you pulled it.

## View Register Version Report End User Documentation

Provide details on register activation and software versions in Point of Sale CMS to help monitor and manage register deployments across different locations.

### Register Version Report - By Merchant - By Country

 
| Field Name | Description |
| --- | --- |
| Country | The country code for registers assigned to that country. |
| No. of Stores | The total number of stores with activated registers. |
| No. of Active Registers | The total number of activated registers. This is equal to the sum of the Activated registers in the Registers list in CMS. |
| Latest Version Installed | The latest app version installed on any activated register. |
| No. of Active Registers on the Version | The total number of activated registers on the latest version. This is equal to the number of registers with a vital from the past 14 days and be on the latest version. Anything without a vital isn’t counted. |
| % of Active Registers on the Version | The percent of activated registers on the latest version. |

### Register Version Report - By Merchant - By Store ID

 
| Field Name | Description |
| --- | --- |
| Store ID | The store's ID. |
| No. of Active Registers | The total number of activated registers. |
| Latest Version Installed | The latest app version installed on any activated register. |
| No. of Active Registers on the Version | The total number of activated registers on the latest version. |
| % of Active Registers on the Version | The percent of activated registers on the latest version. |

### Register Version Report - By Store ID - By Active Register

 
| Field Name | Description |
| --- | --- |
| Register ID | The register ID. |
| Installation ID | The installation ID. |
| Latest Version Installed | The latest version installed on the device. |

### Known Issues & Restrictions

- Data pulled into the report is the current status as of 12 AM UTC on the day you pull it.