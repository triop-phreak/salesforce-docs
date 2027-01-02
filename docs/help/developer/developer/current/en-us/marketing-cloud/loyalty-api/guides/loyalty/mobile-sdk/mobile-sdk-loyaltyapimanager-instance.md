---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1426f05e4b08e2d85da37bb7adc3dfe8f98c0bc21df17c4934b99d95646e38f6
title: Create an Instance of LoyaltyAPIManager Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-loyaltyapimanager-instance.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-loyaltyapimanager-instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d07464eb3fda7f080e02225613d498aeb96bb98059c6de50c37ecb6ae4e66d8e
products:
  - Loyalty Management
---

# Create an Instance of LoyaltyAPIManager Class

Create an instance of `LoyaltyAPIManager` class and interact with the Loyalty Management APIs.

1.  Create an instance of `LoyaltyAPIManager` by using this signature.

    
    ```html
    let loyaltyAPIManager = LoyaltyAPIManager(auth: forceAuthenticator, loyaltyProgramName: "YourLoyaltyProgramName", instanceURL: "YourInstanceURL", forceClient: forceClient)
    ```

2.  Call the appropriate methods to interact with the Loyalty Management API by using this signature.

    
    ```html
    import LoyaltyMobileSDK
    
    let instanceURL = URL(string: "https://your_salesforce_instance_url")!
    let loyaltyProgramName = "YourLoyaltyProgramName"
    let forceClient = ForceClient(clientId: "your_client_id", clientSecret: "your_client_secret", redirectURI: "your_redirect_uri")
    
    let loyaltyAPIManager = LoyaltyAPIManager(instanceURL: instanceURL, loyaltyProgramName: loyaltyProgramName, forceClient: forceClient)
    ```

3.  To enroll an individual member, use this signature.

    
    ```html
    let enrollmentOutput = try await loyaltyAPIManager.postEnrollment(
        membershipNumber: membershipNumber,
        firstName: firstName,
        lastName: lastName,
        email: email,
        phone: phone,
        emailNotification: emailNotification
    ```

    For example:

    
    ```html
    let membershipNumber = "1234567890"
    let firstName = "John"
    let lastName = "Doe"
    let email = "john.doe@example.com"
    let phone = "4157891234"
    let emailNotification = true
    ```

4.  To retrieve the member benefits, use this signature.

    
    ```html
    let benefits = try await loyaltyAPIManager.getMemberBenefits(for: "memberId")
    ```

5.  To retrieve the member profile, use this signature.

    
    ```html
    let profile = try await loyaltyAPIManager.getMemberProfile(for: "memberId")
    ```

6.  To retrieve the Experience Cloud user profile, use this signature.

    
    ```html
    let communityProfile = try await loyaltyAPIManager.getCommunityMemberProfile()
    ```

7.  To opt a member in to a promotion, use this signature.

    
    ```html
    try await loyaltyAPIManager.enrollIn(promotion: "PromotionName", for: "1234567890")
    ```

8.  To opt out a member from a promotion using promotion ID or promotion name, use this signature.

    
    ```html
    try await loyaltyAPIManager.unenroll(promotionId: "promotionId", for: "1234567890")
    try await loyaltyAPIManager.unenroll(promotionName: "PromotionName", for: "1234567890")
    ```

9.  To retrieve loyalty member transactions, use this signature.

    
    ```html
    let transactions = try await loyaltyAPIManager.getTransactions(for: "1234567890")
    ```

10. To retrieve promotions for a loyalty member, use this signature.

    
    ```html
    let promotions = try await loyaltyAPIManager.getPromotions(membershipNumber: "1234567890")
    ```

11. To retrieve vouchers for a loyalty member, use this signature.

    
    ```html
    let vouchers = try await loyaltyAPIManager.getVouchers(membershipNumber: "1234567890")
    ```


