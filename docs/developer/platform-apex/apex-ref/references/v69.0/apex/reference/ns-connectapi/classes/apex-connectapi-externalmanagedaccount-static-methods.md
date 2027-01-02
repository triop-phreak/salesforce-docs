---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff0accd0607bc6aed583c2e74608b3a6531952cb9eca1d2be362afb06bfc0b3f
title: ExternalManagedAccount Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-externalmanagedaccount-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-externalmanagedaccount-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7324059ffa1d39f34e92f67b87082d0c9a9426db6d042b2a6b484da62b686e1d
products:
  - Salesforce Platform
---

# ExternalManagedAccount Class

Get externally managed accounts.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## ExternalManagedAccount Methods

These methods are for `ExternalManagedAccount`. All methods are static.

-   **[getCommunitiesExternalManagedAccounts(communityId)](#getcommunitiesexternalmanagedaccountscommunityid)**  


    Get externally managed accounts available to the context user across all Experience Cloud sites.

-   **[getCommunitiesExternalManagedAccounts(communityId, includeMyAccount)](#getcommunitiesexternalmanagedaccountscommunityid-includemyaccount)**  


    Get externally managed accounts available to the context user, including the context user’s account, across all Experience Cloud sites.

-   **[getExternalManagedAccounts(webstoreId)](#getexternalmanagedaccountswebstoreid)**  


    Get externally managed accounts for a store.

-   **[getExternalManagedAccounts(webstoreId, includeMyAccount)](#getexternalmanagedaccountswebstoreid-includemyaccount)**  


    Get externally managed accounts, including the context user’s account, for a store.


### `getCommunitiesExternalManagedAccounts(communityId)`

Get externally managed accounts available to the context user across all Experience Cloud sites.

#### API Version

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalManagedAccountCollectionOutput getCommunitiesExternalManagedAccounts(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

      Regardless of the ID specified, this method returns externally managed accounts available to the context user across all Experience Cloud sites.

#### Return Value

Type: [`ConnectApi.ExternalManagedAccountCollectionOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-managed-account-collection-output.md)

### `getCommunitiesExternalManagedAccounts(communityId, includeMyAccount)`

Get externally managed accounts available to the context user, including the context user’s account, across all Experience Cloud sites.

#### API Version

53.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalManagedAccountCollectionOutput getCommunitiesExternalManagedAccounts(String communityId, Boolean includeMyAccount)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

      Regardless of the ID specified, this method returns externally managed accounts available to the context user across all Experience Cloud sites.

- _includeMyAccount_

    - : Type: Boolean

      Specifies whether to return the context user’s account (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ExternalManagedAccountCollectionOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-managed-account-collection-output.md)

### `getExternalManagedAccounts(webstoreId)`

Get externally managed accounts for a store.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalManagedAccountCollectionOutput getExternalManagedAccounts(String webstoreId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

#### Return Value

Type: [`ConnectApi.ExternalManagedAccountCollectionOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-managed-account-collection-output.md)

### `getExternalManagedAccounts(webstoreId, includeMyAccount)`

Get externally managed accounts, including the context user’s account, for a store.

#### API Version

53.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalManagedAccountCollectionOutput getExternalManagedAccounts(String webstoreId, Boolean includeMyAccount)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _includeMyAccount_

    - : Type: Boolean

      Specifies whether to return the context user’s account (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ExternalManagedAccountCollectionOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-managed-account-collection-output.md)

