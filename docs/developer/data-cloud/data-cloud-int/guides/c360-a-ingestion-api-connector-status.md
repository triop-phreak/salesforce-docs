---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 370fbe739a5476c0cba1171d36ec4c13cf576329f916760abc4e1bf041526983
title: Find Connector Status for Ingestion API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-ingestion-api-connector-status.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ingestion-api-connector-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fa0da0e3a29e9792d50e02bca83abea83a1750ec4f934afe6185c136f212722
products:
  - Data 360
---
# Find Connector Status for Ingestion API

If you’re an admin for Data 360, you can see the status of your connector app on the app details page. The status indicates the current state of the connector app.

| Status            | Description                                                                                                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Schema Required   | This state is similar to an Inactive state. A schema file is required. This file describes the shape of the data (event structure) that your Ingestion API sends to Data 360.                                                |
| Needs Data Stream | This state is similar to a Pending state. Before sending events to Data 360, create at least one data stream.                                                                                                                |
| In Use            | This state is similar to an Active state and indicates that at least one data stream is created for the app. This state also indicates that the connector is ready to start receiving events from the mobile app or website. |
