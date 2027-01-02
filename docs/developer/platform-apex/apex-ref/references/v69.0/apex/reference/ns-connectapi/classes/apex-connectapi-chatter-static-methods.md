---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e54dde8b5c2219b86eb927d35d6c43f47161b261240245f95637e1b719e8649b
title: Chatter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-chatter-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-chatter-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 595cd88af7f5fa3b7fb474c45e954647beb359cb11ef8e412562d509e7345ae6
products:
  - Salesforce Platform
---

# Chatter Class

Access information about followers and subscriptions for records.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Chatter Methods

These methods are for `Chatter`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[deleteSubscription(communityId, subscriptionId)](#deletesubscriptioncommunityid-subscriptionid)**  


    Delete a subscription. Use this method to stop following a record, a user, or a file.

-   **[getFollowers(communityId, recordId)](#getfollowerscommunityid-recordid)**  


    Get the first page of followers for a record.

-   **[getFollowers(communityId, recordId, pageParam, pageSize)](#getfollowerscommunityid-recordid-pageparam-pagesize)**  


    Get a page of followers for a record.

-   **[getSubscription(communityId, subscriptionId)](#getsubscriptioncommunityid-subscriptionid)**  


    Get information about a subscription.

-   **[submitDigestJob(period)](#submitdigestjobperiod)**  


    Submit a daily or weekly Chatter email digest job.


### `deleteSubscription(communityId, subscriptionId)`

Delete a subscription. Use this method to stop following a record, a user, or a file.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static void deleteSubscription(String communityId, String subscriptionId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subscriptionId_

    - : Type: String

      The ID for a subscription.

#### Return Value

Type: Void

#### Usage

“Following” a user, group, or record is the same as “subscribing” to a user, group, or record. A “follower” is the user who followed the user, group, or record. A “subscription” is an object describing the relationship between the follower and the user, group, or record they followed.

To leave a group, call [`deleteMember(communityId, membershipId)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-chattergroups-static-methods.md#deletemembercommunityid-membershipid).

#### Example

When you follow a user, the call to `ConnectApi.ChatterUsers.follow` returns a `ConnectApi.Subscription` object. To stop following the user, pass the `id` property of that object to this method.


```apex
ConnectApi.Chatter.deleteSubscription(null, '0E8RR0000004CnK0AU');
```

**See Also**  


-   [*Apex Developer Guide*: Follow a Record](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-follow-record.html)
-   [follow(communityId, userId, subjectId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterusers-static-methods.md#followcommunityid-userid-subjectid)

### `getFollowers(communityId, recordId)`

Get the first page of followers for a record.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FollowerPage getFollowers(String communityId, String recordId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recordId_

    - : Type: String

      ID for a record or the keyword `me`.

#### Return Value

Type: [`ConnectApi.​FollowerPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-follower-page.md)

#### Usage

“Following” a user, group, or record is the same as “subscribing” to a user, group, or record. A “follower” is the user who followed the user, group, or record. A “subscription” is an object describing the relationship between the follower and the user, group, or record they followed.

**See Also**  


-   [Follow a Record](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-follow-record.html)

### `getFollowers(communityId, recordId, pageParam, pageSize)`

Get a page of followers for a record.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FollowerPage getFollowers(String communityId, String recordId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recordId_

    - : Type: String

      ID for a record or the keyword `me`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​FollowerPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-follower-page.md)

#### Usage

“Following” a user, group, or record is the same as “subscribing” to a user, group, or record. A “follower” is the user who followed the user, group, or record. A “subscription” is an object describing the relationship between the follower and the user, group, or record they followed.

**See Also**  


-   [_Apex Developer Guide_: Follow a Record](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-follow-record.html)

### `getSubscription(communityId, subscriptionId)`

Get information about a subscription.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Subscription getSubscription(String communityId, String subscriptionId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subscriptionId_

    - : Type: String

      The ID for a subscription.

#### Return Value

Type: [`ConnectApi.​Subscription`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-subscription.md)

#### Usage

“Following” a user, group, or record is the same as “subscribing” to a user, group, or record. A “follower” is the user who followed the user, group, or record. A “subscription” is an object describing the relationship between the follower and the user, group, or record they followed.

**See Also**  


-   [Follow a Record](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-follow-record.html)

### `submitDigestJob(period)`

Submit a daily or weekly Chatter email digest job.

#### API Version

37.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.DigestJobRepresentation submitDigestJob(ConnectApi.DigestPeriod period)`



#### Parameters

**_period_**

Type: [`ConnectApi.DigestPeriod`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidigestperiod)

Time period that’s included in a Chatter email digest. Values are:

-   `DailyDigest`—The email includes up to the 50 latest posts from the previous day.
-   `WeeklyDigest`—The email includes up to the 50 latest posts from the previous week.

#### Return Value

Type: [`ConnectApi.DigestJob`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-digest-job.md#connectapidigestjob)

#### Usage

The times when Chatter sends email digests are not configurable in the UI. To control when email digests are sent and to use this method, contact Salesforce to enable API-only Chatter Digests.

**warning:** Enabling API-only Chatter Digests disables the scheduled digests for your org. You must call the API for your users to receive their digests.

We recommend scheduling digest jobs by implementing the Apex `Schedulable` interface with this method. To monitor your digest jobs from Setup, enter `Background Jobs` in the `Quick Find` box, then select **Background Jobs**.

#### Example

Schedule daily digests:


```apex
global class ExampleDigestJob1 implements Schedulable {
   global void execute(SchedulableContext context) {
      ConnectApi.Chatter.submitDigestJob(ConnectApi.DigestPeriod.DailyDigest);
   }
}
```

Schedule weekly digests:


```apex
global class ExampleDigestJob2 implements Schedulable {
   global void execute(SchedulableContext context) {
      ConnectApi.Chatter.submitDigestJob(ConnectApi.DigestPeriod.WeeklyDigest);
   }
}
```

**See Also**  


-   [Apex Scheduler](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-scheduler.html)

