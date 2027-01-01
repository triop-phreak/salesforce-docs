---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f19ce19c0e89ccd3f3f5fd420fd4303b7c2be46ba4152cdd018a7a78914c0773
title: Integrate API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_integrate.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_integrate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad4ea868b4eb9799c063cf0bf289c490812f1c9c8ed3c0d9c65d241b627eaa32
description: Integrate is a Demand Generation Marketing Orchestration Software that provides tools for management and scalability of demand marketing efforts
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Integrate API Connector

Integrate is a Demand Generation Marketing Orchestration Software that provides tools for management and scalability of demand marketing efforts

- **Data Stream Type**: Choose the Data Stream Type into which the data will be mapped as described in the ‘Extended Properties’ section.

## Prerequisites

Provide your Organization ID and API Key. Complete the following steps in order to retrieve these:

1. Log into Integrate and navigate to ‘Organization Settings’.
2. Click ‘Generate New Key’ in the top-right corner.
3. Input your Organization ID and API Key into the Authentication box.

## Setup Requirements

The Integrate connector is a report-based connector. Select a report from the ‘Report’ dropdown, populated with report name values that are of actual reports already created in Integrate. You can find the Reports in Integrate by navigating to Analytics > Reports

## Extended Properties

Data Stream Type - Select the Data Stream Type into which the data will be mapped. You can map into the following Data Stream Types:

- Ads
- CRM
- CRM Leads
- Conversion Tag
- Generic

## Details

The names of the Unmapped File Fields match the names in the report file you download from Integrate. It isn’t compulsory to map all the available fields - you can map only the fields you need.

## How to QA

- Create the desired report in the Integrate UI for the required date range and then process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the exact same date range. Not all reports are subject of date range - some provide lifetime data. For example, the Leads Report provides lifetime leads data. In such instances follow the same steps, but note that no matter which date range you process, the same data is retrieved.
- Create a Report/Pivot Table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same date range.
- Compare the Measurement Totals and make sure they’re aligned.
- To ensure that you have mapped correctly in terms of Entity relationships, filter the Integrate report for a certain Dimension value and make sure that the list of associated Dimensions seen in the Integrate report corresponds to that seen in Intelligence Data Pipelines when the same filtering is applied. Under the above filtering, make sure that the Measurement values are aligned as well.