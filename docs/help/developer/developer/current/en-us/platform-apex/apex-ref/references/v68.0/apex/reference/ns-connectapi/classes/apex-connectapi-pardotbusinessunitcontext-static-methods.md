---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0dea3252eb74486f7c15937b1123fea4229f44d21808620b75ab89486a55d51
title: PardotBusinessUnitContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-pardotbusinessunitcontext-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-pardotbusinessunitcontext-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec160c65eae8bcddd122f92975707169fc4ef4274052326a33f25c9176161a41
products:
  - Salesforce Platform
---

# PardotBusinessUnitContext Class

Get the Pardot business units the context user has access to.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## PardotBusinessUnitContext Methods

These methods are for `PardotBusinessUnitContext`. All methods are static.

-   **[getBusinessUnitContext()](#getbusinessunitcontext)**  


    Get the Pardot business units the context user has access to.

-   **[getBusinessUnitContextByIsCurrentStatus(isCurrent)](#getbusinessunitcontextbyiscurrentstatusiscurrent)**  


    Get the Pardot business units the context user has access to by specifying the current status.


### `getBusinessUnitContext()`

Get the Pardot business units the context user has access to.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PardotBusinessUnitContextOutput getBusinessUnitContext()`



#### Return Value

Type: [`ConnectApi.PardotBusinessUnitContextOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-pardot-business-unit-context-output.md)

### `getBusinessUnitContextByIsCurrentStatus(isCurrent)`

Get the Pardot business units the context user has access to by specifying the current status.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PardotBusinessUnitContextOutput getBusinessUnitContextByIsCurrentStatus(Boolean isCurrent)`



#### Parameters

- _isCurrent_

    - : Type: Boolean

      Specifies whether to return only the business unit that’s selected as the context user's current business unit context in the business unit switcher of the Pardot Lightning app (`true`) or to return only the business units that aren’t selected as the context user's current business unit context (`false`).

#### Return Value

Type: [`ConnectApi.PardotBusinessUnitContextOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-pardot-business-unit-context-output.md)

