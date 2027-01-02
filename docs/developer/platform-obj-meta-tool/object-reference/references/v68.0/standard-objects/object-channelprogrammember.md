---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 988fe86567b64acadeab405069628b730d4dd40ca8982e5054dd5a15ffbe7441
title: ChannelProgramMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-channelprogrammember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogrammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b6707072ad424b816cbbfcdc056ca2afaf545bf3eb816685e133eba7bc2c497
products:
  - Salesforce Platform
---
# ChannelProgramMember

Represents a partner who is a member of a channel program.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### LevelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the channel program level.
- **Relationship name:** Level
- **Relationship type:** relationship
- **Refers to:** [ChannelProgramLevel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogramlevel.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the channel program member.

### PartnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the partner.
- **Relationship name:** Partner
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ProgramId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the channel program.
- **Relationship name:** Program
- **Relationship type:** masterdetail
- **Refers to:** [ChannelProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogram.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ChannelProgramMemberFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 46.0.

- [ChannelProgramMemberHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 46.0.

- [ChannelProgramMemberOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ChannelProgramMemberShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md): Introduced in API version 43.0.

