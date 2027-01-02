---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3538bad962cea89d3e8b37b5eaa18d11862aba4334bc449c1eb9bb1a12eac1da
title: MsgChannelUsageExternalOrg
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-msgchannelusageexternalorg.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-msgchannelusageexternalorg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00fed0652050e59410274503dbaee655a8c26854811121fecc39c70b0f2135a1
products:
  - Salesforce Platform
---
# MsgChannelUsageExternalOrg

Represents the Enterprise ID (EID) and Business Unit (MID) for Marketing Cloud connections in a Unified Messaging channel.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ExternalOrgIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Enterprise ID (EID) of a Marketing Cloud connection.

### ExternalSubOrgIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Business Unit (MID) of a Marketing Cloud connection.

### MessagingChannelUsageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The associated MessagingChannelUsage record, which must have a DeploymentType of `MJ` (referring to Marketing Cloud Journey Builder).

This field is a relationship field.
- **Relationship name:** MessagingChannelUsage
- **Relationship type:** masterdetail
- **Refers to:** [MessagingChannelUsage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannelusage.html)

## Usage

MsgChannelUsageExternalOrg records apply only to MessagingChannelUsage records related to Marketing Cloud.

Only one MsgChannelUsageExternalOrg record can exist for each MessagingChannelUsage record with a DeploymentType of `MJ`. MsgChannelUsageExternalOrg records are created when an admin enters the EID and MID for a Marketing Cloud application in Unified Messaging Setup and then clicks **Connect**.

The data saved in a MsgChannelUsageExternalOrg record is used for making a connection to Marketing Cloud. If an admin disconnects a Marketing Cloud application in Unified Messaging Setup, the saved EID and MID are used during deprovisioning.

