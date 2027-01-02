---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7c6f0959057f6cbeacc602d460450926ac7ffd1210681083856df1c3f1b93ae
title: Loyalty Program Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/program-process-template/connect-resources-process-name.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-process-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3903c5a6c0112b5388684a97a0c3e57193311db2ecc8bff7e92304ed1eac1d3a
products:
  - Loyalty Management
---

# Loyalty Program Process

Run a loyalty process created from a loyalty program process template.

Out-of-the-box loyalty program process templates come with a default set of process parameters. You can configure new parameters or remove the default ones by simply cloning a template and running the configured parameters as a customized loyalty process using the loyalty program process API. For example, when using the _CreditPointsToMembers_ process template to credit points to a loyalty member, you can configure the currency value so that the credited points can be redeemed in the currency you’ve specified.

The request and response parameters for the loyalty program process API vary depending on the input and output parameters configured for a loyalty program process in a Salesforce org.

## Resource


```nolang
/connect/loyalty/programs/${programName}/program-processes/${processName}
```

## Resource Examples

|Loyalty Process API|Loyalty Process Template Name|Description|
|-------------------|-----------------------------|-----------|
|[`/connect/loyalty/programs/​​​DEMO_PROGRAM/program-processes/​CANCEL_VOUCHER`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-cancel-voucher.md)|`CancelVoucher`|Cancel a voucher.|
|[`/connect/loyalty/programs/​DEMO_PROGRAM/program-processes/​CREDIT_POINTS_TO_MEMBERS`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-credit-points-to-members.md)|`CreditPointsToMembers`|Credit pre-calculated points to a loyalty member on every transaction.|
|[`/connect/loyalty/programs/​DEMO_PROGRAM/program-processes/​DEBIT_POINTS_FROM_MEMBERS`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-debit-points-from-members.md)|`DebitPointsFromMembers`|Redeem a loyalty member’s pre-calculated points on a transaction.|
|[`/connect/loyalty/programs/​DEMO_PROGRAM/program-processes/​ENROLL_IN_PROMOTION`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-enroll-ln-promotion.md)|`EnrollInPromotion`|Enroll a loyalty member to a promotion.|
|[`/connect/loyalty/programs/​DEMO_PROGRAM/program-processes/​GET_MEMBER_PROMOTIONS`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-get-member-promotions.md)|`GetMemberPromotions`|View eligible promotions of a loyalty member.|
|[`/connect/loyalty/programs/​DEMO_PROGRAM/program-processes/​ISSUE_VOUCHER`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-issue-voucher.md)|`IssueVoucher`|Issue a new voucher to a loyalty member.|
|[`/connect/loyalty/programs/​DEMO_PROGRAM/program-processes/​UNENROLL_MEMBER`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-unenroll-member.md)|`UnenrollMember`|Unenroll a member from a loyalty program.|
|[`/connect/loyalty/programs/​DEMO_PROGRAM/program-processes/​UPDATE_MEMBER_DETAILS`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-update-member-details.md)|`UpdateMemberDetails`|Update a loyalty member profile.|
|[`/connect/loyalty/programs/​DEMO_PROGRAM/program-processes/​UPDATE_TIER`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-update-tier.md)|`TierProcessing`|Change the tier for a loyalty member.|

## Available Version

56.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`programName`|String|Name of the loyalty program.|Required|56.0|
|`processName`|String|Name of the process created from a loyalty program process template.|Required|56.0|

## Request Body for POST

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`processParameters`|[Loyalty Process Parameter Map](https://developer.salesforce.com/docs/marketing/requests/connect-requests-loyalty-process-parameter-map.md)|Input parameters for running the loyalty process.|Required|56.0|

## Response Body for POST

[Loyalty Process Output](https://developer.salesforce.com/docs/marketing/responses/connect-responses-loyalty-process-output.md)

-   **[Cancel a Voucher](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-cancel-voucher.md)**  


    Change the status of a voucher to canceled.

-   **[Credit Points to Members](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-credit-points-to-members.md)**  


    Credit pre-calculated points to a loyalty member on every transaction.

-   **[Debit Points from Members](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-debit-points-from-members.md)**  


    Redeem a loyalty member’s pre-calculated points on a transaction.

-   **[Enroll for Promotions](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-enroll-ln-promotion.md)**  


    Enroll a loyalty member to a promotion.

-   **[Get Member Promotions](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-get-member-promotions.md)**  


    View all eligible promotions of a loyalty member.

-   **[Issue a Voucher](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-issue-voucher.md)**  


    Issue a new voucher to a loyalty member.

-   **[Unenroll a Member](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-unenroll-member.md)**  


    Unenroll a member from a loyalty program.

-   **[Opt Out from a Promotion](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-unenroll-promotion.md)**  


    Opt out a loyalty program member from an available promotion.

-   **[Update Member Details](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-update-member-details.md)**  


    Update personal and preference details of a member.

-   **[Update Member Tier](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-update-tier.md)**  


    Upgrade or downgrade tier for a loyalty member.


