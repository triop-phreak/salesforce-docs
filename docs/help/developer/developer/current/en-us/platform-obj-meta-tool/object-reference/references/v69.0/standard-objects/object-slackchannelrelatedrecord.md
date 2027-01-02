---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a74894c23476f60cc0766e60008fb0eda6498cc6abba4f8bc92a933a3947624
title: SlackChannelRelatedRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-slackchannelrelatedrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-slackchannelrelatedrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a7bdf75dfaac8f3c7b987c3675e175a14d3f89b443db7552a02b3e552ca1641
products:
  - Salesforce Platform
---
# SlackChannelRelatedRecord

Represents the related record mapping between a Slack channel and a Salesforce record that’s made when you create a Salesforce channel.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### Name

- **Type:** string
- **Properties:** Filter, Sort
- **Description:** The name of the related record mapping.

### RelatedRecord

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The Salesforce record ID associated with the related record mapping.

### SlackChannel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Slack channel ID of the Salesforce channel associated with the related record mapping.

### TopLevelTeam

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Slack Enterprise org ID associated with the Salesforce channel.

## Usage

Use this object to retrieve and query the related record mapping between a Slack channel and a Salesforce record. You can select this object in Salesforce Flow Builder and Slack Workflow Builder to trigger actions when a Salesforce channel is created.

This object is read only. You can’t create, modify, or delete the related record mappings between Slack channels and Salesforce records using this object.

