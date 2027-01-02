---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6017a3da5195364b9410c6e59fb09b1e06ba496ea48a5ef65111d0873708aebb
title: SocialEngagement Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-socialengagement-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-socialengagement-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b9f2d1dc2b89af9e30e639976bd5d4daf052b572b6d25a7b6b7c188ccddf837
products:
  - Salesforce Platform
---

# SocialEngagement Class

Manage information about social accounts or fan pages for social networks.

**note:** Social Studio was retired on November 18, 2024.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

**See Also**  


-   [*Knowledge Article*: Marketing Cloud Social Studio Retirement](https://help.salesforce.com/s/articleView?id=000392005&type=1)

## SocialEngagement Methods

These methods are for `SocialEngagement`. All methods are static.

-   **[deleteSocialPost(socialPostId, socialAccountId)](#deletesocialpostsocialpostid-socialaccountid)**  


    Delete a social post from its social network.

-   **[followSocialPersona(socialPersonaId, socialAccountId)](#followsocialpersonasocialpersonaid-socialaccountid)**  


    Follow a social persona in its social network.

-   **[followSocialPostPersona(socialPostId, socialAccountId)](#followsocialpostpersonasocialpostid-socialaccountid)**  


    Follow a social persona on a social post in its social network.

-   **[getIntents(socialPostId)](#getintentssocialpostid)**  


    Get available intents for a social post.

-   **[getManagedSocialAccount(id)](#getmanagedsocialaccountid)**  


    Get a managed social account that is in the org and assigned to the user.

-   **[getManagedSocialAccounts()](#getmanagedsocialaccounts)**  


    Gets a list of managed social accounts that are in the org and assigned to the user.

-   **[getManagedSocialAccounts(socialNetwork)](#getmanagedsocialaccountssocialnetwork)**  


    Get a list of managed social accounts that are in the org and assigned to the user.

-   **[getRelationship(id, socialPersonaId)](#getrelationshipid-socialpersonaid)**  


    Get the follow relationship between a managed social account and a social persona.

-   **[hideSocialPost(socialPostId, socialAccountId)](#hidesocialpostsocialpostid-socialaccountid)**  


    Hide a social post in its social network.

-   **[likeSocialPost(socialPostId, socialAccountId)](#likesocialpostsocialpostid-socialaccountid)**  


    Like a social post in its social network.

-   **[massApprove(massApproval)](#massapprovemassapproval)**  


    Approve or reject the publishing of a large number of social posts.

-   **[recallApproval(socialPostId)](#recallapprovalsocialpostid)**  


    Recall an approval request to publish a social post.

-   **[unfollowSocialPersona(socialPersonaId, socialAccountId)](#unfollowsocialpersonasocialpersonaid-socialaccountid)**  


    Stop following a social persona in its social network.

-   **[unfollowSocialPostPersona(socialPostId, socialAccountId)](#unfollowsocialpostpersonasocialpostid-socialaccountid)**  


    Stop following a social persona of a social post in its social network.

-   **[unhideSocialPost(socialPostId, socialAccountId)](#unhidesocialpostsocialpostid-socialaccountid)**  


    Unhide a social post in its social network.

-   **[unlikeSocialPost(socialPostId, socialAccountId)](#unlikesocialpostsocialpostid-socialaccountid)**  


    Unlike a social post in its social network.


### `deleteSocialPost(socialPostId, socialAccountId)`

Delete a social post from its social network.

**note:** Deleting a social post from its social network doesn’t delete the record from Salesforce.

#### API Version

46.0–61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DeleteSocialPostIntent deleteSocialPost(String socialPostId, String socialAccountId)`



#### Parameters

- _socialPostId_

    - : Type: String

      ID of the social post to delete.

- _socialAccountId_

    - : Type: String

      ID of the social account that deletes the post.

#### Return Value

Type: [`ConnectApi.DeleteSocialPostIntent`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-delete-social-post-intent-output.md)

### `followSocialPersona(socialPersonaId, socialAccountId)`

Follow a social persona in its social network.

#### API Version

45.0–61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FollowSocialPersonaIntent followSocialPersona(String socialPersonaId, String socialAccountId)`



#### Parameters

- _socialPersonaId_

    - : Type: String

      ID of the social persona to follow.

- _socialAccountId_

    - : Type: String

      ID of the social account that follows the social persona.

#### Return Value

Type: [`ConnectApi.FollowSocialPersonaIntent`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-follow-social-persona-intent-output.md)

### `followSocialPostPersona(socialPostId, socialAccountId)`

Follow a social persona on a social post in its social network.

#### API Version

45.0–61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FollowSocialPersonaIntent followSocialPostPersona(String socialPostId, String socialAccountId)`



#### Parameters

- _socialPostId_

    - : Type: String

      ID of the social post authored by the social persona to follow.

- _socialAccountId_

    - : Type: String

      ID of the social account that follows the social persona.

#### Return Value

Type: [`ConnectApi.FollowSocialPersonaIntent`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-follow-social-persona-intent-output.md)

### `getIntents(socialPostId)`

Get available intents for a social post.

#### API Version

45.0–61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SocialPostIntents getIntents(String socialPostId)`



#### Parameters

- _socialPostId_

    - : Type: String

      ID of a social post.

#### Return Value

Type: [`ConnectApi.SocialPostIntents`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-social-post-intents-output.md)

### `getManagedSocialAccount(id)`

Get a managed social account that is in the org and assigned to the user.

#### API Version

44.0–61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedSocialAccount getManagedSocialAccount(String id)`



#### Parameters

- _id_

    - : Type: String

      Description: Internal SFDC ID for this managed social account.

#### Return Value

Type: [`ConnectApi.ManagedSocialAccount`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-social-account-output.md#connectapimanagedsocialaccount)

### `getManagedSocialAccounts()`

Gets a list of managed social accounts that are in the org and assigned to the user.

#### API Version

44.0–61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedSocialAccounts getManagedSocialAccounts()`



#### Return Value

Type: [`ConnectApi.ManagedSocialAccounts`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-social-accounts-setup-output.md#connectapimanagedsocialaccounts)

### `getManagedSocialAccounts(socialNetwork)`

Get a list of managed social accounts that are in the org and assigned to the user.

#### API Version

44.0–61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedSocialAccounts getManagedSocialAccounts(ConnectApi.SocialNetworkProvider socialNetwork)`



#### Parameters

**_socialNetwork_**

Type: [`ConnectApi.SocialNetworkProvider`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisocialnetworkprovider)

Description: Filters results based on the social network. Values are:

-   `Facebook`
-   `GooglePlus`
-   `Instagram`
-   `InstagramBusiness`
-   `KakaoTalk`
-   `Kik`
-   `Line`
-   `LinkedIn`
-   `Messenger`
-   `Other`
-   `Pinterest`
-   `QQ`
-   `Rypple`
-   `SinaWeibo`
-   `SMS`
-   `Snapchat`
-   `Telegram`
-   `Twitter`
-   `VKontakte`
-   `WeChat`
-   `WhatsApp`
-   `YouTube`

#### Return Value

Type: [`ConnectApi.ManagedSocialAccounts`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-social-accounts-setup-output.md#connectapimanagedsocialaccounts)

### `getRelationship(id, socialPersonaId)`

Get the follow relationship between a managed social account and a social persona.

#### API Version

46.0–61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SocialAccountRelationship getRelationship(String id, String socialPersonaId)`



#### Parameters

- _id_

    - : Type: String

      ID of the managed social account.

- _socialPersonaId_

    - : Type: String

      ID of the social persona.

#### Return Value

Type: [`ConnectApi.SocialAccountRelationship`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-social-account-relationship-output.md)

### `hideSocialPost(socialPostId, socialAccountId)`

Hide a social post in its social network.

#### API Version

46.0–61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.HideSocialPostIntent hideSocialPost(String socialPostId, String socialAccountId)`



#### Parameters

- _socialPostId_

    - : Type: String

      ID of the social post to hide.

- _socialAccountId_

    - : Type: String

      ID of the social account that hides the post.

#### Return Value

Type: [`ConnectApi.HideSocialPostIntent`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-hide-social-post-intent-output.md)

### `likeSocialPost(socialPostId, socialAccountId)`

Like a social post in its social network.

#### API Version

46.0–61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.LikeSocialPostIntent likeSocialPost(String socialPostId, String socialAccountId)`



#### Parameters

- _socialPostId_

    - : Type: String

      ID of the social post to like.

- _socialAccountId_

    - : Type: String

      ID of the social account that likes the post.

#### Return Value

Type: [`ConnectApi.LikeSocialPostIntent`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-like-social-post-intent-output.md)

### `massApprove(massApproval)`

Approve or reject the publishing of a large number of social posts.

#### API Version

46.0–61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SocialPostMassApprovalOutput massApprove(ConnectApi.SocialPostMassApprovalInput massApproval)`



#### Parameters

- _massApproval_

    - : Type: [`ConnectApi.SocialPostMassApprovalInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-social-post-mass-approval.md)

      A `ConnectApi.SocialPostMassApprovalInput` body that includes a list of social post IDs and the action to approve or reject publishing them.

#### Return Value

Type: [`ConnectApi.SocialPostMassApprovalOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-social-post-mass-approval.md)

### `recallApproval(socialPostId)`

Recall an approval request to publish a social post.

#### API Version

46.0–61.0

#### Requires Chatter

No

#### Signature

`public static Void recallApproval(String socialPostId)`



#### Parameters

- _socialPostId_

    - : Type: String

      ID of the social post.

#### Return Value

Type: Void

### `unfollowSocialPersona(socialPersonaId, socialAccountId)`

Stop following a social persona in its social network.

#### API Version

45.0–61.0

#### Requires Chatter

No

#### Signature

`public static Void unfollowSocialPersona(String socialPersonaId, String socialAccountId)`



#### Parameters

- _socialPersonaId_

    - : Type: String

      ID of the social persona to stop following.

- _socialAccountId_

    - : Type: String

      ID of the social account that stops following the social persona.

#### Return Value

Type: Void

### `unfollowSocialPostPersona(socialPostId, socialAccountId)`

Stop following a social persona of a social post in its social network.

#### API Version

45.0–61.0

#### Requires Chatter

No

#### Signature

`public static Void unfollowSocialPostPersona(String socialPostId, String socialAccountId)`



#### Parameters

- _socialPostId_

    - : Type: String

      ID of the social post authored by the social persona to stop following.

- _socialAccountId_

    - : Type: String

      ID of the social account that stops following the social persona.

#### Return Value

Type: Void

### `unhideSocialPost(socialPostId, socialAccountId)`

Unhide a social post in its social network.

#### API Version

46.0–61.0

#### Requires Chatter

No

#### Signature

`public static Void unhideSocialPost(String socialPostId, String socialAccountId)`



#### Parameters

- _socialPostId_

    - : Type: String

      ID of the social post to unhide.

- _socialAccountId_

    - : Type: String

      ID of the social account that unhides the post.

#### Return Value

Type: Void

### `unlikeSocialPost(socialPostId, socialAccountId)`

Unlike a social post in its social network.

#### API Version

46.0–61.0

#### Requires Chatter

No

#### Signature

`public static Void unlikeSocialPost(String socialPostId, String socialAccountId)`



#### Parameters

- _socialPostId_

    - : Type: String

      ID of the social post to unlike.

- _socialAccountId_

    - : Type: String

      ID of the social account that unlikes the post.

#### Return Value

Type: Void

