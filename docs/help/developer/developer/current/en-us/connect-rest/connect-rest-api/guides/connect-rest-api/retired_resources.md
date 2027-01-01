---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4db0d37f8e4b9137e7de1630d15519f4ad6897ee9da875c24e69c660ec913a7
title: Retired Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/retired_resources.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/retired_resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 375d5b1f5697dad3711bb68307e2dc17e379b296bc1d990a34354ecd2b184354
products:
  - Salesforce Platform
---
# Retired Resources

These Connect REST API resources are retired. They're no longer available in the latest API versions and have no reference documentation. For the current resource set, see the [Connect REST API Reference](https://developer.salesforce.com/docs/platform/connect-rest-api/references/).

Resources are grouped by the API family that they belonged to. Each entry lists the resource paths and HTTP methods as they existed before retirement.

## Connect REST API (Core)

These resources belonged to the core Connect REST API.

### Datacloud Resources

| Resource                            | Path                                          | Methods |
| ----------------------------------- | --------------------------------------------- | ------- |
| Datacloud Company Information       | `/connect/datacloud/companies/companyId`      | GET     |
| Datacloud Contact Import            | `/connect/datacloud/contact-imports`          | POST    |
| Datacloud Contact Information       | `/connect/datacloud/contacts/contactId`       | GET     |
| Datacloud Orders                    | `/connect/datacloud/orders`                   | POST    |
| Datacloud OrderId Information       | `/connect/datacloud/orders/orderId`           | GET     |
| Datacloud Company Order Information | `/connect/datacloud/orders/orderId/companies` | GET     |
| Datacloud Contact Order Information | `/connect/datacloud/orders/orderId/contacts`  | GET     |
| Datacloud Usage                     | `/connect/datacloud/usage/userId`             | GET     |

### Forecasting Resources

| Resource                                     | Path                                                                  | Methods | Retired In |
| -------------------------------------------- | --------------------------------------------------------------------- | ------- | ---------- |
| Forecasting Jump-To-User                     | `/connect/forecasting/jump-to-user`                                   | GET     | v43.0      |
| Forecasting Manager Ancestors Query          | `/connect/forecasting/manager-ancestors`                              | GET     | v43.0      |
| Forecasting Manager Ancestors, Specific User | `/connect/forecasting/manager-ancestors/forecastingManagerUserRoleId` | GET     | v43.0      |
| Forecasting User Access                      | `/connect/forecasting/user-access`                                    | GET     | v42.0      |

### Social Engagement Resources

| Resource                                      | Path                                                                                       | Methods           | Retired In |
| --------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------- | ---------- |
| Social Posts Intents, Mass Approval           | `/connect/social-engagement/social-posts/intents/approvals`                                | PATCH             | v61.0      |
| Social Posts Intents                          | `/connect/social-engagement/social-posts/socialPostId/intents`                             | GET               | v61.0      |
| Social Posts Intents, Delete Social Post      | `/connect/social-engagement/social-posts/socialPostId/intents/deletes/socialAccountId`     | PUT               | v61.0      |
| Social Posts Intents, Follow Persona          | `/connect/social-engagement/social-posts/socialPostId/intents/follow/socialAccountId`      | PUT, DELETE, POST | v61.0      |
| Social Posts Intents, Hide Social Post        | `/connect/social-engagement/social-posts/socialPostId/intents/hide/socialAccountId`        | DELETE, PUT, POST | v61.0      |
| Social Posts Intents, Like Social Post        | `/connect/social-engagement/social-posts/socialPostId/intents/likes/socialAccountId`       | DELETE, PUT, POST | v61.0      |
| Social Posts Intents, Recall Publish Approval | `/connect/social-engagement/social-posts/socialPostId/intents/approval`                    | DELETE            | v61.0      |
| Managed Social Accounts                       | `/connect/social-engagement/managed-social-accounts`                                       | GET               | v61.0      |
| Managed Social Account                        | `/connect/social-engagement/managed-social-accounts/id`                                    | GET               | v61.0      |
| Managed Social Account Relationships          | `/connect/social-engagement/managed-social-accounts/id/relationships/socialPersonaId`      | GET               | v61.0      |
| Social Persona Intents, Follow                | `/connect/social-engagement/social-persona/socialPersonaId/intents/follow/socialAccountId` | PUT, DELETE       | v61.0      |

### Social Engagement Setup Resources

| Resource                                     | Path                                                                      | Methods            | Retired In |
| -------------------------------------------- | ------------------------------------------------------------------------- | ------------------ | ---------- |
| Social Engagement Setup                      | `/connect/social-engagement/setup`                                        | PUT, DELETE        | v61.0      |
| Social Engagement Setup Configuration        | `/connect/social-engagement/setup/config`                                 | GET, PATCH         | v61.0      |
| Managed Social Accounts Setup Authentication | `/connect/social-engagement/setup/managed-social-accounts/authentication` | GET                | v61.0      |
| Managed Social Accounts Setup                | `/connect/social-engagement/setup/managed-social-accounts`                | GET, POST          | v61.0      |
| Managed Social Account Setup                 | `/connect/social-engagement/setup/managed-social-accounts/id`             | GET, PATCH, DELETE | v61.0      |
| Social Engagement Terms of Service           | `/connect/social-engagement/terms-of-service`                             | PUT, PATCH         | v61.0      |

### User Resources

| Resource                 | Path                                                          | Methods           | Retired In |
| ------------------------ | ------------------------------------------------------------- | ----------------- | ---------- |
| User Conversation Status | `/chatter/users/me/conversations/conversationId/mark-read`    | POST, PUT         | —          |
| User Photo               | `/chatter/users/userId/photo`                                 | GET, POST         | v34.0      |
| User Photo               | `/connect/communities/communityId/chatter/users/userId/photo` | GET, POST         | v34.0      |
| User Status              | `/chatter/users/me/status`                                    | GET, DELETE, POST | —          |
| User Status              | `/chatter/users/userId/status`                                | GET, DELETE, POST | —          |

### Zones Resources

| Resource            | Path                                                           | Methods | Retired In |
| ------------------- | -------------------------------------------------------------- | ------- | ---------- |
| List of Zones       | `/connect/zones`                                               | GET     | —          |
| List of Zones       | `/connect/communities/communityId/zones`                       | GET     | —          |
| Zone Information    | `/connect/zones/zoneId`                                        | GET     | —          |
| Zone Information    | `/connect/communities/communityId/zones/zoneId`                | GET     | —          |
| Zone Search Results | `/connect/zones/zoneId/search-results`                         | GET     | —          |
| Zone Search Results | `/connect/communities/communityId/zones/zoneId/search-results` | GET     | —          |

## Chatter Feeds

These resources belonged to the Chatter feeds families.

### Feed Items Resources

| Resource                        | Path                                                                              | Methods            | Retired In |
| ------------------------------- | --------------------------------------------------------------------------------- | ------------------ | ---------- |
| Feed Items Batch                | `/chatter/feed-items/batch/feedItemIds`                                           | GET                | —          |
| Feed Items Query                | `/chatter/feed-items`                                                             | GET, HEAD          | —          |
| Feed Items, Specific Feed Item  | `/chatter/feed-items/feedItemId`                                                  | GET, DELETE, PATCH | —          |
| Feed Items Comments             | `/chatter/feed-items/feedItemId/comments`                                         | GET, POST, HEAD    | v31.0      |
| Feed Items Likes                | `/chatter/feed-items/feedItemId/likes`                                            | GET, POST          | —          |
| Feed Items Polls                | `/chatter/feed-items/feedItemId/poll`                                             | GET, PATCH         | —          |
| Feed Items Topics               | `/chatter/feed-items/feedItemId/topics`                                           | DELETE, POST       | —          |
| Moderation Flags on a Feed Item | `/connect/communities/communityId/chatter/feed-items/feedItemId/moderation-flags` | GET, DELETE, POST  | v31.0      |

### Feeds Resources

| Resource                                    | Path                                                                   | Methods   | Retired In |
| ------------------------------------------- | ---------------------------------------------------------------------- | --------- | ---------- |
| Bookmarks Feed Items                        | `/chatter/feeds/bookmarks/userId/feed-items`                           | GET       | v31.0      |
| Bookmarks Feed Items                        | `/chatter/feeds/bookmarks/userId/feed-items/flat`                      | GET       | v31.0      |
| Experience Cloud Site Moderation Feed Items | `/connect/communities/communityId/chatter/feeds/moderation/feed-items` | GET       | v31.0      |
| Company Feed Items                          | `/chatter/feeds/company/feed-items`                                    | GET       | v31.0      |
| Favorites Feed Items                        | `/chatter/feeds/favorites/userId/favoriteId/feed-items`                | GET       | v31.0      |
| Files Feed Items                            | `/chatter/feeds/files/userId/feed-items`                               | GET       | v31.0      |
| Files Feed Items                            | `/chatter/feeds/files/userId/feed-items/flat`                          | GET       | v31.0      |
| Filter Feed Items                           | `/chatter/feeds/filter/userId/keyPrefix/feed-items`                    | GET       | v31.0      |
| Filter Feed Items                           | `/chatter/feeds/filter/userId/feed-items/flat`                         | GET       | v31.0      |
| Groups Feed Items                           | `/chatter/feeds/groups/userId/feed-items`                              | GET       | v31.0      |
| Groups Feed Items                           | `/chatter/feeds/groups/userId/feed-items/flat`                         | GET       | v31.0      |
| News Feed Items                             | `/chatter/feeds/news/userId/feed-items`                                | GET, POST | v31.0      |
| News Feed Items                             | `/chatter/feeds/news/userId/feed-items/flat`                           | GET, POST | v31.0      |
| People Feed Items                           | `/chatter/feeds/people/userId/feed-items`                              | GET       | v31.0      |
| People Feed Items                           | `/chatter/feeds/people/userId/feed-items/flat`                         | GET       | v31.0      |
| Record Feed Items                           | `/chatter/feeds/record/recordId/feed-items`                            | GET, POST | v31.0      |
| Record Feed Items                           | `/chatter/feeds/record/userId/feed-items/flat`                         | GET, POST | v31.0      |
| To Feed Items                               | `/chatter/feeds/to/userId/feed-items`                                  | GET, HEAD | v31.0      |
| To Feed Items                               | `/chatter/feeds/to/me/feed-items/flat`                                 | GET, HEAD | v31.0      |
| To Feed Items                               | `/chatter/feeds/to/userId/feed-items/flat`                             | GET, HEAD | v31.0      |
| Topics Feed Items                           | `/chatter/feeds/topics/topicId/feed-items`                             | GET       | v31.0      |
| User Profile Feed Items                     | `/chatter/feeds/user-profile/userId/feed-items`                        | GET       | v31.0      |
| User Profile Feed Items                     | `/chatter/feeds/user-profile/me/feed-items/flat`                       | GET       | v31.0      |
| User Profile Feed Items                     | `/chatter/feeds/user-profile/userId/feed-items/flat`                   | GET       | v31.0      |

## Commerce

These resources belonged to the Commerce API.

### Commerce Einstein Resources

| Resource                                                    | Path                                                                                | Methods | Retired In |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------- | ---------- |
| Commerce Einstein Webstore Deployment Status                | `/commerce/einstein/webstores/webstoreId/status`                                    | GET     | v54.0      |
| Commerce Einstein Webstore Configuration                    | `/commerce/einstein/webstores/webstoreId/configuration`                             | GET     | v54.0      |
| Commerce Einstein Webstore Activities, Export               | `/commerce/einstein/webstores/webstoreId/activities/export-jobs`                    | POST    | v54.0      |
| Commerce Einstein Webstore Activities, Export Status        | `/commerce/einstein/webstores/webstoreId/activities/export-jobs/jobId`              | GET     | v54.0      |
| Commerce Einstein Webstore Activities, Download Export File | `/commerce/einstein/webstores/webstoreId/activities/export-jobs/jobId/file-content` | GET     | v54.0      |
| Commerce Einstein Webstore Activities, Purge                | `/commerce/einstein/webstores/webstoreId/activities/purge-jobs`                     | POST    | v54.0      |
| Commerce Einstein Webstore Activities, Purge Status         | `/commerce/einstein/webstores/webstoreId/activities/purge-jobs/jobId`               | GET     | v54.0      |
| Commerce Webstore Promotions, Associate Action              | `/commerce/webstores/webstoreId/promotions/actions/associate`                       | POST    | v55.0      |
| Commerce Webstore Promotions, Execute Action                | `/commerce/webstores/webstoreId/promotions/actions/execute`                         | POST    | v55.0      |

### Commerce Webstore Checkout and Cart

| Resource                                      | Path                                                                               | Methods     | Retired In |
| --------------------------------------------- | ---------------------------------------------------------------------------------- | ----------- | ---------- |
| Commerce Webstore Cart Inventory Reservations | `/commerce/webstores/webstoreId/carts/cartStateOrId/inventory-reservations`        | DELETE, PUT | v63.0      |
| Commerce Webstore Checkout Coupon, Delete     | `/commerce/webstores/webstoreId/checkouts/activeOrCheckoutId/coupons/cartCouponId` | DELETE      | v62.0      |
| Commerce Webstore Checkout Coupons            | `/commerce/webstores/webstoreId/checkouts/activeOrCheckoutId/coupons`              | POST        | v62.0      |
