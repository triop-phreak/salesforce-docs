---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0292ee83e29aca1d7415a64bdee9a37b091887fef00b973f4b0c79b0839d3f66
title: Create an Instance of LoyaltyAPIManager Class for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-android-loyaltyapimanager.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-android-loyaltyapimanager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66b5038f5f587fd118366d4d4201835dab02dd589f7ab6abf43fe0fd2ef488a5
products:
  - Loyalty Management
---

# Create an Instance of LoyaltyAPIManager Class for Android

Create an instance of the `LoyaltyAPIManager` class and interact with the Loyalty Management APIs.

1.  Create an instance of `LoyaltyAPIManager` by using this signature.

    
    ````kotlin
    val loyaltyAPIManager = LoyaltyAPIManager(
                auth = forceAuthManager,
                instanceUrl = mInstanceUrl,
                loyaltyClient = LoyaltyClient(forceAuthManager, mInstanceUrl)
            )```
    ````

2.  To interact with the Loyalty Management API, call the appropriate methods by using this signature.

    
    ```kotlin
    import LoyaltyMobileSDK
    
    val forceAuthManager = ForceAuthManager(applicationContext)
    val mInstanceUrl =
                forceAuthManager.getInstanceUrl() ?: AppSettings.DEFAULT_FORCE_CONNECTED_APP.instanceUrl
    val loyaltyAPIManager = LoyaltyAPIManager(
                auth = forceAuthManager,
                instanceUrl = mInstanceUrl,
                loyaltyClient = LoyaltyClient(forceAuthManager, mInstanceUrl)
            ) 
    ```

3.  To enroll an individual member, use this signature.

    
    ```kotlin
    let membershipNumber = "1234567890"
    let firstName = "John"
    let lastName = "Doe"
    let email = "john.doe@example.com"
    let phone = "4157891234"
    let emailNotification = true
    
    loyaltyAPIManager.postEnrollment(
                        firstName = firstName,
                        lastName = lastName,
                        email = email,
                        additionalContactAttributes = mapof("phone" to phone),
                        emailNotification = emailNotification,
                        memberStatus = MemberStatus.ACTIVE,
                        createTransactionJournals = true,
                        transactionJournalStatementFrequency = TransactionalJournalStatementFrequency.MONTHLY,
                        transcationJournalStatementMethod = TransactionalJournalStatementMethod.EMAIL,
                        enrollmentChannel = EnrollmentChannel.EMAIL,
                        canReceivePromotions = true,
                        canReceivePartnerPromotions = true
                    )
    ```

4.  To retrieve the member benefits, use this signature.

    
    ```kotlin
    loyaltyAPIManager.getMemberBenefits(memberId = null, membershipKey = "1234567890")
    
    ```

5.  To retrieve the member profile, use this signature.

    
    ```kotlin
    loyaltyAPIManager.getMemberProfile(memberId = null, membershipKey = "1234567890", programCurrencyName = null)
    ```

6.  To opt a member into a promotion, use this signature.

    
    ```kotlin
    loyaltyAPIManager.enrollInPromotions(membershipNumber = "1234567890", promotionName = "PromotionName")
    ```

7.  To opt out a member from a promotion using promotion ID or promotion name, use this signature.

    
    ```kotlin
    loyaltyAPIManager.unEnrollPromotion(membershipNumber = "1234567890", promotionName = "PromotionName")
    ```

8.  To retrieve loyalty member transactions, use this signature.

    
    ```kotlin
    loyaltyAPIManager.getTransactions(membershipNumber = "1234567890", pageNumber = null, 
                journalTypeName = null, journalSubTypeName = null, periodStartDate = null, periodEndDate = null)
    ```

9.  To retrieve promotions for a loyalty member, use this signature.

    
    ```kotlin
    loyaltyAPIManager.getEligiblePromotions(membershipKey = "1234567890", memberId = null)
    ```

10. To retrieve vouchers for a loyalty member, use this signature.

    
    ```kotlin
    loyaltyAPIManager.getVouchers(
                    membershipKey = "1234567890", vouchreStatus = null, pageNumber = 1, productId = null,
                    productCategoryId = null, productName = null, productCategoryName = null
                )
    ```


