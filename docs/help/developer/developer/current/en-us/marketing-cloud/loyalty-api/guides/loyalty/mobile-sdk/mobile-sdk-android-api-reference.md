---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b790e0dc8fe84825de7bb9f0c4d9121cbd60b8b8a58dbdd1de9545c7d7f1d431
title: Loyalty Management Mobile SDK API References for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-android-api-reference.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-android-api-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00c4e59a18e939fd2442c9c6b4d96ae7cb234849e924561698b6915b0f745691
products:
  - Loyalty Management
---

# Loyalty Management Mobile SDK API References for Android

The Loyalty Management Mobile SDK for Android interacts with Salesforce Loyalty Management APIs and retrieves member benefits, transactions, profiles, promotions, vouchers, enrolls an individual member, opts a member out of a promotion.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

Interact with the Loyalty Management APIs, including:

|Resource|Description|
|--------|-----------|
|[`/loyalty-programs/${loyaltyProgramName}/individual-member-enrollments`](https://developer.salesforce.com/docs/marketing/loyalty-api/resources/connect-resources-enroll-individual-member.md)|Individual Member Enrollments|
|[`/connect/loyalty/programs/${programName}/program-processes/EnrollInPromotion`](https://developer.salesforce.com/docs/marketing/loyalty-api/resources/program-process-template/connect-resources-enroll-ln-promotion.md)|Enroll for Promotions|
|[services/apexrest/expense-analysis](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-expenseanalysis.md)|Expense Analysis|
|[`/connect/loyalty/programs/${programName}/program-processes/GetMemberPromotions`](https://developer.salesforce.com/docs/marketing/loyalty-api/resources/program-process-template/connect-resources-get-member-promotions.md)|Get Member Promotions|
|[`/connect/loyalty/member/${memberId}/memberbenefits`](https://developer.salesforce.com/docs/marketing/loyalty-api/resources/connect-resources-member-benefits.md)|Member Benefits|
|[`/loyalty-programs/${loyaltyProgramName}/members`](https://developer.salesforce.com/docs/marketing/loyalty-api/resources/connect-resources-member-profile.md)|Member Profile|
|[`/loyalty/programs/${programName}/members/${membershipNumber}/vouchers`](https://developer.salesforce.com/docs/marketing/loyalty-api/resources/connect-resources-member-vouchers.md)|Member Vouchers|
|[services/apexrest/receipt-status-updation](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-receiptstatusupdation.md)|Receipt Status Updation|
|[services/apexrest/upload-receipt](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-receiptupload.md)|Receipt Upload|
|[`/connect/loyalty/programs/${programName}/transaction-history`](https://developer.salesforce.com/docs/marketing/loyalty-api/resources/connect-resources-transaction-history.md)|Transaction History|
|[`/connect/loyalty/programs/${programName}/program-processes/UnenrollMember`](https://developer.salesforce.com/docs/marketing/loyalty-api/resources/program-process-template/connect-resources-unenroll-promotion.md)|Opt Out from a Promotion|

