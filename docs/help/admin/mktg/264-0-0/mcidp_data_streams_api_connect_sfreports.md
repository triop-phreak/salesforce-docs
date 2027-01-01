---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f8aae9ef60c24944c3728018efdfb4e4766189ee25a79efcb7c4a5253fece80
title: Salesforce Reports API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_sfreports.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_sfreports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76f8bd6fe02cf8d6e2d2be09e303057895f7f71882c641589a1d2309d24ed7d5
description: The Salesforce Reports API connector retrieves reports created in Salesforce, in this connector you will have access to all the reports in Salesforce to which you have permissions for. Since the reports in Salesforce are customizable, once you save the stream you will be directed to the Mapping screen to allow you the same level of customization in Marketing Cloud Intelligence Data Pipelines.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Salesforce Reports API Connector

The Salesforce Reports API connector retrieves reports created in Salesforce, in this connector you will have access to all the reports in Salesforce to which you have permissions for. Since the reports in Salesforce are customizable, once you save the stream you will be directed to the Mapping screen to allow you the same level of customization in Marketing Cloud Intelligence Data Pipelines.

- **Data Lagging**: 1 Day

## Prerequisites

- A valid Salesforce username and password.

## Details

- Since the date field in Salesforce Reports is customizable, Marketing Cloud Intelligence Data Pipelines will not automatically map the Date Dimension
- Marketing Cloud Intelligence Data Pipelines will always process the most current version of the report from Salesforce. Note that this means that when reprocessing Salesforce Reports streams, only the latest version of the report will be retrieved and not the prior version.
- Salesforce has a limit for the number of rows allowed in a single report (up to 2000 rows per report). To make sure that all your data is retrieved properly it is advised that you create reports that are narrowed down to a specific view using filters. A limited report will have a lesser chance of reaching the row limit.
    - You will only have the option to choose from 2,000 total reports. Therefore, if you have over this amount, you need to either delete some reports or create a new user that will have access only to the reports you want to fetch, so the list of reports is below the maximum.
- If your report has changed, check the mapping of the stream and edit accordingly.
- **Data Stream Processing**: LIFETIME. Marketing Cloud Intelligence Data Pipelines will always pull the most current version of the report from Salesforce in a LIFETIME method since oftentimes, many of the reports does not contain date variables(reports such as leads or opportunities for example), hence processing using a date range is irrelevant for this API.

## Extended Properties

- Choose the appropriate Data Stream Type - Either CRM, Buy Data or Generic.