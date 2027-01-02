---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54eb02c7192bdcbbd5e46fa0a4f316549fa8fe8a4c165a0fcbeac8564a272ada
title: Loyalty Management Mobile SDK API References for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-api-reference.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f867b680664ee3e50a241621b0e5569bbf77331f9fc5d52edd0a903d9e6da630
products:
  - Loyalty Management
---

# Loyalty Management Mobile SDK API References for iOS

These API references describe the functions, classes, methods, parameters, and return values of the Loyalty Management Mobile SDK. If your admin has enabled Receipt Make API requests to Salesforce from the POS system to enroll members, view member details, view transactions, manage vouchers, create orders, and accrue and redeem points and vouchers.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled.|

-   **[Individual Member Enrollments](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-enrollmember.md)**  


    Enroll an individual member in a loyalty program, while asynchronously sending data to the Individual Member Enrollments API.

-   **[Enroll for Promotions](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-enrollforpromo.md)**  


    Enroll loyalty program member to a promotion, while asynchronously sending data to the Enroll for Promotions API.

-   **[Expense Analysis](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-expenseanalysis.md)**  


    Stores the product and information from a receipt submitted for review by a member. To get the receipt information, access the LoyaltyProgramMember object reference.

-   **[Get Member Promotions](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-geteligiblepromotions.md)**  


    Retrieve a list of promotions that the member is eligible for, while asynchronously requesting data from the Get Member Promotions loyalty program process API.

-   **[Member Benefits](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-getmemberbenefits.md)**  


    Retrieve a list of benefits for a member, while asynchronously requesting data from the Member Benefits API.

-   **[Member Profile](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-getmemberprofile.md)**  


    Get the profile details of a loyalty program member, while asynchronously requesting data from the Member Profile API.

-   **[Member Vouchers](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-getvouchers.md)**  


    Retrieve a list of vouchers issued to the member, while asynchronously requesting data from the Member Vouchers API.

-   **[Receipt Status Updation](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-receiptstatusupdation.md)**  


    Update the status of the receipt, reward points, and create a transaction journal for each line item in the receipt.

-   **[Receipt Upload](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-receiptupload.md)**  


    Upload and scan a receipt with a receipt scanning app that uses optical character recognition to read and interpret receipts. For the unlocked package, this API uploads the image into the Amazon S3 bucket.

-   **[Transaction History](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-gettrandhist.md)**  


    Retrieve member’s transaction history, while asynchronously requesting data from the Transaction History API.

-   **[Opt Out from a Promotion](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-optoutpromo.md)**  


    Opt out a loyalty program member from an available promotion.


