---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63241ad8edacbc5831c2f15e1aa8ff9025f842a18783da7921348253f5fb294e
title: Adobe Analytics API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_adobeanal.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_adobeanal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a27773c60a61eb32fb615acc6b78faedd55d4236904526015c1060104c64e15
description: Adobe Analytics is a Web Analytics service that tracks and reports website traffic and interaction.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Adobe Analytics API Connector

Adobe Analytics is a Web Analytics service that tracks and reports website traffic and interaction.

- **Channel**: Web Analytics
- **Data Stream Type**:
    - Web Analytics
    - Web Analytics Pages
- **Data Lag**: 1 Day

## Prerequisites

To connect to Adobe Analytics, you need a valid username and Secret Key.

- To retrieve your User Name value, combine your User Name and Company Name values in the following format: Username:Company.
- The Secret Key is different from a password and is found within the Adobe Analytics platform, under My Account > Edit Profile > Web Service. Copy the string in the Shared Secret field. If you are unable to see your Shared Key, contact your Adobe Analytics Administrator.

## General Setup

Enter your credentials and select the Profile you want to pull data for.

## Extended Properties

- **Location Breakdown** – Select this to add a further breakdown to the data retrieved by the API, resulting in a higher level of granularity on which the Measurements can be sliced. The following Breakdown is available when pulling data from the Adobe Analytics API, in addition to the standard data being pulled:
    - **Country** – Select to pull country data and add the Dimension ‘Country’ to the dataset.
- **Get Pages** – Select this checkbox to retrieve page-level data. The following fields are added to the Web Analytics Pages Data Stream Type:
    - Web Analytics Page Path Level 1
    - Web Analytics Page Path Level 2
    - Web Analytics Page Path
    - Web Analytics Page Hostname

## QA Your Data

- Create the desired report in the Adobe Analytics platform for the required date range. Next, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
- Create a Report/Pivot Table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.