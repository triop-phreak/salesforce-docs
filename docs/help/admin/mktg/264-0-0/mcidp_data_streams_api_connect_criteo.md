---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5aee86b05f1e7e90d5e088703ef804200cdaf769f02dc9c9ddcba5574acb51a8
title: Criteo For Marketers API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_criteo.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_criteo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec0df41763695ad28bd6c5e37bea260c1694fe52f3d91729563b72222f6e727e
description: This API Connector is for Criteo's Marketers Platform.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Criteo For Marketers API Connector

This API Connector is for Criteo's Marketers Platform.

- **Channel**: Display
- **Data Lag**: 1 Day

## Prerequisites

- Criteo username and password
- REST API User–created under the "Account Settings" tab.

## Details

When setting up Criteo in Marketing Cloud Intelligence Data Pipelines, a Criteo login window appears. After you enter your Criteo credentials, select all the portfolios you want Intelligence Data Pipelines to access. From the selected portfolios, you can later select specific entities you want to create a data stream for.

Note:

- If you don’t select all the portfolios you will need to repeat this process for any unselected portfolios in the future.
- You can only select portfolios for which you have admin permission. When clicking on the consent link, you will only be able to validate portfolios you are an Admin for.