---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ae22df9712713f3ef733ae47c3826037ebc0473dcfd7b0e8559e6b0ec0d7dcc
title: Access to Reporting - Austria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_access_to_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_access_to_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb4b849ca4a282d5d9c80777479ab0619f29e1f8098e6206b98b205cf4b1378b
description: Point of Sale reporting data is available at both the company and register levels. This means auditors can easily request and get the required DEP files.
products:
  - Commerce
release: "264"
---
# Access to Reporting - Austria

Point of Sale reporting data is available at both the company and register levels. This means auditors can easily request and get the required DEP files.

Reporting can be accessed at both the company level and the specific register level.

## Company-Level Reporting Data Download

In case of an audit in the store, the auditor can request for the DEP File.

To download DEP files.

1. Login to EFSTA Dashboard via URL Portal.efsta.net/dashboard.
2. From the home page, select Organizations and make sure that Show Companies is checked.
3. Select the company name, which will open the properties window.
4. Select Data Share and provide the required date range. Then, select Share Data. Upon clicking Share Data, you will see a Link and key.
5. Select Copy key and then select the LINK. You'll be navigated to another window where you can select the download file and enter the key you copied in the last step.
6. Download the following files:
    
    Journal archive (JSON)
    
    AT Datenerfassungsprotokoll §7 RKSV
7. You will see multiple JSON files downloaded for each register setup in both Austrian stores. Provide these files to the auditor.

## Register Level Reporting Data Download

If the auditor requests files for a specific store's registers, then follow the next steps:

1. On the screen, select the EFR number. You'll be able to see a screen where all the registers are listed.
2. Select the icon located in the right-hand corner.
3. Enter the data range for the data you need to download and select SHARE DATA. You will see a URL and Key. Copy the Key and select the URL.
4. You'll be navigated to another tab where you will paste the Key that you copied earlier then select OK. This will download the data for one specific register.

## Register Level Reporting Data Download

To identify a store's registers, look for your store ID.

![A store ID and Register](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_register_id.png)