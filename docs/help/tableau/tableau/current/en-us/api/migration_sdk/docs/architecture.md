---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4acc26fa3d71e4a54d90982828868e633a8c41813aebc0c9d541cbf498d88bce
title: Architecture
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/migration_sdk/docs/architecture.md
canonical_url: https://help.tableau.com/current/api/migration_sdk/en-us/docs/architecture.html
source_site: help.tableau.com
content_type: documentation
content_hash: d8012eb7b31f13032bc26bdaa581c3b3027642d94bc482a940aecda877e3d6d1
description: Documentation for the Tableau Migration SDK
---
# Architecture

  

🕐 _2 min read_

The Migration SDK is designed as a local application that primarily downloads content from Tableau Server to a local machine and then publishes it to Tableau Server. The Migration SDK exclusively uses the [Tableau REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api.htm) to migrate content.

graph LR
A <--> B
C <--> B
B <--> D
subgraph Tableau Server
A\[APIs\]
end

subgraph User Application
B\[Migration SDK\]
end

subgraph Tableau Cloud
C\[APIs\]
end

D\[(Temporary storage)\]

## API Throttling

Tableau Cloud has published [Site Capacity limits](https://help.tableau.com/current/online/en-us/to_site_capacity.htm) to ensure all customers have a consistent performance experience. This includes limits on how many API calls a user can make on a specific Tableau Cloud Site within an hour.

The Migration SDK is limited by Tableau’s throttling limits for REST API operations. Tableau Cloud limits REST API usage to 40,000 calls per user per site per hour. Additionally, select REST API calls have lower limits detailed in [Tableau Cloud Site Capacity](https://help.tableau.com/current/online/en-us/to_site_capacity.htm).

If a throttling limit is hit, API operations will be paused until the next hour. Because of this, you might notice delays in the migration progress. This is normal and expected.

## Security

The Migration SDK relies on HTTPS to secure data in transit. Tableau Cloud API connections require HTTPS, and we recommend configuring HTTPS to connect to Tableau Server when available. The Migration SDK encrypts downloaded files by default to secure data at rest.

The Migration SDK requires a personal access tokens (PAT) to authenticate the user running the migration with Tableau APIs. These tokens must be created on both Tableau Server and Tableau Cloud. For more information, see [Personal Access Tokens](https://help.tableau.com/current/online/en-us/security_personal_access_tokens.htm) in the Tableau Help Documentation.

The Migration SDK does not persist PATs. We recommend that you securely store your tokens.