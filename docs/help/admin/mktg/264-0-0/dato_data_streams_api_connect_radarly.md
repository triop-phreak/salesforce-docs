---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 312c04114e3e3a9621e2a8c34f579e6e6f9d5b57e58855d04b3d02dbd0779518
title: Radarly API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_radarly.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_radarly.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1f2be7d21c447926c64c5070a2cf49a1c941309ca979ce499f9d02ce1675645
description: Radarly by Linkfluence, is a social listening platform that uses Artificial Intelligence (AI) to turn social data into valuable insights. With Radarly, users can leverage social data and gather valuable consumer insights online.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Radarly API Connector

Radarly by Linkfluence, is a social listening platform that uses Artificial Intelligence (AI) to turn social data into valuable insights. With Radarly, users can leverage social data and gather valuable consumer insights online.

- Channel: Social Listening
- Data Stream Type: Social Listening
- Data Lagging: 1 Day

## Prerequisites

To connect to the Radarly API, provide a valid Radarly username and password with API access.

## General Setup

After selecting a Project, you can choose to retrieve a single or several Queries, or leave the field empty to retrieve all. Retrieving too many Queries could result in a large amount of data, causing a timeout. If this happens, reduce the number of Queries per data stream.

## Known Issues

- Some platforms don’t allow Radarly to return all the content through their APIs. For example, Twitter restricts their content to be distributed through APIs only to Tweet IDs, Direct Message IDs, and/or User IDs.
- Token limitation - A Radarly user can only use a single data source authentication. This means that in order to use it in different Workspaces, the data source authentication must be shared to the entire Account.

## QA Your Data

This section outlines the steps to take to make sure your data is working in Marketing Cloud Intelligence.

1. Select your Project and then your Dashboard.
2. Select Posts.
3. Configure your filters to match the filters you have in Intelligence
4. Select your date range and export the file.
5. Compare the file to your data in Intelligence.