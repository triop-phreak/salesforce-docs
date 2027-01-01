---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f492f6cbefb82727180a39b9a04babed5e4cdb90665e9fd87314e7bfb11d076
title: Seeding into a Salesforce Production Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_salesforce_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_salesforce_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c60f19833c21ce87e2bd03df94b8821923734d91ceee7e964b54d3d290d4b164
description: When you run seeding jobs with a Salesforce production org as the destination, keep these points in mind.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Seeding into a Salesforce Production Org

When you run seeding jobs with a Salesforce production org as the destination, keep these points in mind.

## Requirements and Limitations

- Customer/account must have purchased the Backup & Recover and Seeding products
- Only the user that is assigned the Master Admin role is shown/can select valid production orgs in the UI’s Seed… > <template name> dialog > General tab > Destination field drop-down
- Per seeding job, the number of records that can be seeded into a production org is limited to 10K records. When the number of records to be seeded exceeds this limit, the seeding job is canceled
- Only the published version of a seeding template - whether a Nodes template or a Levels template - can be used to seed into a production org
- In order to execute a seeding job into the selected production org, the production org must have a valid/successful backup that satisfies both of the following conditions:
    - The backup contains all of the seeding template’s objects
    - The backup was executed within the last 24 hours
- (This requirement safeguards the user’s ability to perform a Restore of the production org’s data, should it be necessary following the execution of the seeding job.) If the Seeding application identifies that no such backup exists, the seeding job is canceled
- The Users object is not supported for seeding into a production org. Should a seeding template include this object, the seeding job fails with the relevant error message
- Seeding methods Incremental and Upsert are available for seeding into a production org (method Clean and Insert is not available for use)
- Automations cannot be disabled for seeding into a production org
- Scheduling a seeding job is not supported for seeding into a production org
- Own API does not support (can’t be used for) seeding into a production org

## User Interface Details

In the Seed… > <template name> dialog > General tab > Destination field drop-down, valid production orgs display grouped by their provider, for example, Salesforce Production

Upon user confirmation of the seeding into a production org, Seeding processing records the following information about the event in the UI’s Auditing tab (> Account Settings > Auditing tab):

<username> has confirmed seeding to production service: <production\_service> using template: "<template\_name>" with id: #<template\_id> from source service: <source\_service> (Seeding)

In the Recent Seeds tab, seeding jobs that seed into a Salesforce production org, their Destination column entry displays in blue highlight