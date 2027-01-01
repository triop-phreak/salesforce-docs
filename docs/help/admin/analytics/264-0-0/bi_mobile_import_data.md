---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1a4c260fb885945e3130186e9b9ae081d374b66120cbdc81f70d5dee20b1c28
title: Two Approaches for Importing Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_mobile_import_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_mobile_import_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65587383324f62f00a782876eca842a97728c22cb816e06efcbd62d9da4b9480
description: Create dataset from external files or via a URL from inside CRM Analytics.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Two Approaches for Importing Data

Create dataset from external files or via a URL from inside CRM Analytics.

In iOS, there are many places from which you can import a data file, such as an email app or a Web browser. Depending on where you import a data file from, the way in which you access it differs. Look for prompts to **Open in...** or for sharing icons (![Share](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_button_share_ios.png)). These prompts and icons allow you to open the data file in CRM Analytics, which launches the data import process.

1. Locate a CSV, TSV, or XLSX data file, or a ZIP file containing multiple data files.
2. Tap either **Open in...** or the share icon (![Share](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_button_share_ios.png)).
3. To begin importing data, tap the Analytics icon (![Analytics App Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_button_analytics.png)).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

In the Playground, tap the settings icon (![Settings gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_settings_gear_icon.png)) and tap **Add Your Data**. Then tap **Add Data from a Remote Source** and enter the URL for your data file. To paste a URL, touch and hold the text box. Then tap **Import Data**.

With either approach, CRM Analytics launches the CRM Analytics Data Connector, which guides you through the rest of the data import process. Depending on your data file, the import process can include selecting the sheets to import from an XLSX file and mapping the data fields.

![Data Mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_data_mapping.png)

You’ll find your new dataset in a new CRM Analytics app in the navigation menu.