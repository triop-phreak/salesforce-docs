---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a7699d026a703f8ad295ba616e05004ad4f0ea2c71f38403561025b2da2e91c
title: Marketing Cloud (Granular) API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_mcloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_mcloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 631fde512d4b587f151144308700d68556e6a13f22e7e6000cbff064732c93c7
description: The Salesforce Marketing Cloud platform delivers relevant, personalized journeys across channels and devices, enabling marketers to deliver the right message at the right time throughout all phases of the relationship. The Marketing Cloud Granular (Standard) connector enables you to pull in all data from Email Studio, Mobile Studio, and Journey Builder into a Granular Data Center.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Marketing Cloud (Granular) API Connector

The Salesforce Marketing Cloud platform delivers relevant, personalized journeys across channels and devices, enabling marketers to deliver the right message at the right time throughout all phases of the relationship. The Marketing Cloud Granular (Standard) connector enables you to pull in all data from Email Studio, Mobile Studio, and Journey Builder into a Granular Data Center.

- Channel: Display
- Data Stream Type: Granular Data Center
- Data Lagging: 1 Day

## Prerequisites

This API connector supports: Enterprise 1.0 Enterprise 2.0 Core or Connect.

You must ensure that the credentials you’re using have access to the parent member, otherwise the authentication will fail.

To connect to the Salesforce Marketing Cloud API, you need a valid username and password with API access, Enterprise-level access, and must also be an Admin and Marketing Cloud Admin.

Complete the following steps to enable Marketing Cloud Intelligence Integration:

- Log in to your Salesforce Marketing Cloud account and click your username on the top right of the screen.
- Under **Settings**, select **Setup**.
- Expand **Users**.
- Click **Roles**.
- Select the role you want to update permissions for. Remember, that user must be an Admin and Marketing Cloud Admin.
- Scroll down and click the + icon to expand Intelligence.
- Under **Enable Intelligence Integration**, select the **Allow** checkbox.

If you want to access Journey Builder, MobileConnect and/or MobilePush data make sure you have API access to the relevant features as well. Contact your Marketing Cloud representative if you don’t have access, or if you encounter any issues.

## Details

Click [here](https://datorama-graphics-freshdesk.s3.amazonaws.com/API%20Migration/SFMC%20Granular%20Data%20Sets.xlsx) to view the Salesforce Marketing Cloud granular data set.

The SFMC Granular connector pulls the following types from MC:

  
| Source | Type | Extraction Mode |
| --- | --- | --- |
| Subscriber | General | Snapshot |
| Enterprise Profile Attribute | Email | Snapshot |
| Contact Point Email | Email | Snapshot |
| Email Engagement Send | Email | Incremental |
| Email Engagement Open | Email | Incremental |
| Email Engagement Click | Email | Incremental |
| Email Engagement Bounce | Email | Incremental |
| Email Engagement Complaint | Email | Incremental |
| Email Engagement Unsubscribe | Email | Incremental |
| Email Publication | Email | Snapshot |
| Email Template | Email | Snapshot |
| Campaign | General | Snapshot |
| Journey | General | Snapshot |
| Journey Activity | General | Snapshot |
| Contact Point Phone | Mobile SMS | Snapshot |
| SMS Template | Mobile SMS | Incremental |
| Contact Point App | Mobile Push | Snapshot |
| Push Engagement Event | Mobile Push | Incremental |
| Push Undelivered Engagement Event | Mobile Push | Incremental |
| Push Template | Mobile Push | Snapshot |

Extraction modes:

- Snapshot - The entire data set is pulled daily.
- Incremental - Only new records are pulled every day.

Currently, this connector doesn’t retrieve historical data.

## General Setup

After entering your credentials, select the following options:

- **Account** - Select the relevant account that you want to retrieve data for.
- **Source** - Select the sources you want to pull data for. You can select multiple sources to pull, and a data stream is created for each of them.
- **SubProfile** - It’s mandatory to select a SubProfile for Mobile and/or Push source types. Email source types don’t require a SubProfile and if one is selected, it is ignored and all sub profiles for the account will be pulled.

An error message appears when a SubProfile is required and hasn’t been selected.

## QA Your Data

- Create the desired report in the Marketing Cloud platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Marketing Cloud Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.