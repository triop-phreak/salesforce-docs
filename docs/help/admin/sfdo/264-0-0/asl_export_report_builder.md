---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 318e4fc4d75dfa0a5305d7910b3d45b0e9eb26f742e75b80f2df788dfac996d9
title: Export Accounting Data With the Report Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_export_report_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_export_report_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3650f5a1d4501aa380d61cc0feb1f6eb431f7368458a286e7ba955729987615
description: After the transaction journal records are ready, create a report with this data, and export it as a comma-separated values (CSV) file. Then, import that file into your accounting system.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Export Accounting Data With the Report Builder

After the transaction journal records are ready, create a report with this data, and export it as a comma-separated values (CSV) file. Then, import that file into your accounting system.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS AND USER PERMISSIONS"><caption>REQUIRED EDITIONS AND USER PERMISSIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create, edit, and delete reports in private folders: | Create and Customize Reports |
| To create, edit, and delete reports in public and private folders: | Report Builder OR Report Builder (Lightning Experience) |
| To export reports: | Export Reports |

## Create a Transaction Journal Report

1. On the Reports tab, click **New Report**.
2. Select the **Transaction Journals** report type, and then click **Start Report**.
3. The report opens in edit mode, and shows a preview. Customize your report until it shows the data that you need.
4. Click **Save**, and then enter a report name.
5. Save your changes.
6. To view the report results, click **Run**.

See [Build a Report in Lightning Experience](https://help.salesforce.com/s/articleview?id=analytics.reports_build_lex.htm&type=5).

## Export a Transaction Journal Report

1. On the Reports tab, next to the report to export, click ![Show Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/resources-product/images/show_more_actions_icon.png), and then select **Export**.
2. Click **Details Only**, and then select the **Comma Delimited .csv** format.
3. Select an encoding, and then click **Export**.
4. If prompted by a browser dialog, select a location and save the file.

See [Export a Report](https://help.salesforce.com/s/articleview?id=analytics.reports_export.htm&type=5).