---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12a630b817937b31e2d43c4dddac815b31aeae116149c6c6eeec28f38d54304d
title: LifeSciConvMsgTmpl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifesciconvmsgtmpl.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifesciconvmsgtmpl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1fd80d034b5db105216e131309c1f0bfe3ba2c0651f7241b49aa4d6e6ad3097
products:
  - Life Sciences
---

# LifeSciConvMsgTmpl

Represents a preapproved message template for Life Sciences communications to healthcare professionals and organizations. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChannelType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The channel in which this message template can be used.
- **Possible values**:

  - `WhatsApp`
  - `SMS`

### CommSubscriptionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The communication subscription that's required to use the message template.

  This field is a relationship field.

- **Relationship Name**: CommSubscription
- **Refers To**: CommSubscription

### ConversationMessageDefId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The conversation message definition on which the Life Sciences message template is based.

  This field is a relationship field.

- **Relationship Name**: ConversationMessageDef
- **Refers To**: ConversationMessageDef

### InvitationActionType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of action for which the message template is used when sending invitations.
- **Possible values**:

  - `Create`
  - `Update`
  - `Cancel`

### InvitationContextType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the context in which the email template can be used, such as for provider visits.
- **Possible values**:

  - `Provider Visit`

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the message template is active (true) or not (false).

### IsDefaultAutoTemplate

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the message template is the default for sending invitations automatically (true) or not (false).

### LifeSciMarketableProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Life Sciences Marketable Product that this message template is used for.

  This field is a relationship field.

- **Relationship Name**: LifeSciMarketableProduct
- **Refers To**: LifeSciMarketableProduct
