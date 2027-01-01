---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9918c5da29a09fdb1b6c0a57bb5f16633587d0bdf358bd4ae43ce9fc98e42f40
title: Salesforce Reports API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_sfreports.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_sfreports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a52a467fbb430cfe41aab0cb5a05260825a7b22857779966a9f7e9423e93bf0a
description: The Salesforce Reports API connector retrieves reports created in Salesforce, in this connector you will have access to all the reports in Salesforce to which you have permissions for. Since the reports in Salesforce are customizable, once you save the stream you will be directed to the Mapping screen to allow you the same level of customization in Marketing Cloud Intelligence.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Salesforce Reports API Connector

The Salesforce Reports API connector retrieves reports created in Salesforce, in this connector you will have access to all the reports in Salesforce to which you have permissions for. Since the reports in Salesforce are customizable, once you save the stream you will be directed to the Mapping screen to allow you the same level of customization in Marketing Cloud Intelligence.

- Data Lagging: 1 Day

## Prerequisites

- A valid Salesforce username and password.

## Details

- Since the date field in Salesforce Reports is customizable, Marketing Cloud Intelligence will not automatically map the Date Dimension
- Marketing Cloud Intelligence will always process the most current version of the report from Salesforce. Note that this means that when reprocessing Salesforce Reports streams, only the latest version of the report will be retrieved and not the prior version.
- Salesforce has a limit for the number of rows allowed in a single report (up to 2000 rows per report). To make sure that all your data is retrieved properly it is advised that you create reports that are narrowed down to a specific view using filters. A limited report will have a lesser chance of reaching the row limit.
    - You will only have the option to choose from 2,000 total reports. Therefore, if you have over this amount, you need to either delete some reports or create a new user that will have access only to the reports you want to fetch, so the list of reports is below the maximum.
- If your report has changed, check the mapping of the stream and edit accordingly.
- **Data Stream Processing**: LIFETIME. Marketing Cloud Intelligence will always pull the most current version of the report from Salesforce in a LIFETIME method since oftentimes, many of the reports does not contain date variables(reports such as leads or opportunities for example), hence processing using a date range is irrelevant for this API.

## Extended Properties

- Choose the appropriate Data Stream Type - Either CRM, Buy Data or Generic.