---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf6381936a8f3c341f76d47dee72ef1ea5e3ccd2a1b6b3231743c0cd12483142
title: LoyaltyAPIInterface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-android-loyaltyapiinterface.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-android-loyaltyapiinterface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bf771e0af1500f62f1655cde2513b7cceebceb3403b6b9db4ba6791843a2562
products:
  - Loyalty Management
---

# LoyaltyAPIInterface

The `LoyaltyApiInterface` class defines the interface for creating, formatting, and sending REST requests to the Salesforce service. This class stores REST API call definitions for all Loyalty API.

`LoyaltyAPIInterface`


```kotlin
public interface LoyaltyApiInterface
```

## Method Summary

|Modifier and Type|Method|Method Detail|Description|
|-----------------|------|-------------|-----------|
|`abstract Result<EnrollmentResponse>`|`postEnrollment(@Url() String url, @Body() EnrollmentRequest json)`|`postEnrollment`|Creates a POST request for an individual enrollment for the loyalty program.|
|`abstract Result<MemberProfileResponse>`|`getMemberProfile(@Url() String url, @Query(value = "memberId") String memberId, @Query(value = "membershipNumber") String membershipNumber, @Query(value = "programCurrencyName") String programCurrencyName)`|`getMemberProfile`|Retrieves profile details related to the member ID.|
|`abstract Result<MemberBenefitsResponse>`|`getMemberBenefits(@Url() String url, @Query(value = "membershipNumber") String membershipNumber)`|`getMemberBenefits`|Retrieves benefits related to the member ID.|
|`abstract Result<TransactionsResponse>`|`getTransactions(@Url() String url, @Query(value = "pageNumber") Integer pageNumber, @Query(value = "journalTypeName") String journalTypeName, @Query(value = "journalSubTypeName") String journalSubTypeName, @Query(value = "periodStartDate") String periodStartDate, @Query(value = "periodEndDate") String periodEndDate)`|`getTransactions`|Retrieves transactions related to the member.|
|`abstract Result<PromotionsResponse>`|`getEligiblePromotions(@Url() String url, @Body() PromotionsRequest requestBody)`|`getEligiblePromotions`|Retrieves promotions that a promotion is eligible to enroll for.|
|`abstract Result<EnrollPromotionsResponse>`|`enrollInPromotion(@Url() String url, @Body() PromotionsRequest requestBody)`|`enrollInPromotion`|Enrolls member in a promotion.|
|`abstract Result<UnenrollPromotionResponse>`|`unenrollPromotion(@Url() String url, @Body() PromotionsRequest requestBody)`|`unenrollPromotion`|Opts out a member from an available promotion.|
|`abstract Result<VoucherResult>`|`getVouchers(@Url() String url, @Query(value = "voucherStatus") String voucherStatus, @Query(value = "pageNumber") Integer pageNumber, @Query(value = "productId") String productId, @Query(value = "productCategoryId") String productCategoryId, @Query(value = "productName") String productName, @Query(value = "productCategoryName") String productCategoryName)`|`getVouchers`|Retrieves vouchers that are available to the program member.|

Example `postEnrollment`:


```nolang
@POST() abstract Result<EnrollmentResponse> postEnrollment(@Url() String url, @Body() EnrollmentRequest json)
```

Example `getMemberProfile`:


```nolang
@GET() abstract Result<MemberProfileResponse> getMemberProfile(@Url() String url, @Query(value = "memberId") String memberId, @Query(value = "membershipNumber") String membershipNumber, @Query(value = "programCurrencyName") String programCurrencyName)
```

Example `getMemberBenefits`:


```nolang
@GET() abstract Result<MemberBenefitsResponse> getMemberBenefits(@Url() String url, @Query(value = "membershipNumber") String membershipNumber)
```

Example `getTransactions`:


```nolang
@GET() abstract Result<TransactionsResponse> getTransactions(@Url() String url, @Query(value = "pageNumber") Integer pageNumber, @Query(value = "journalTypeName") String journalTypeName, @Query(value = "journalSubTypeName") String journalSubTypeName, @Query(value = "periodStartDate") String periodStartDate, @Query(value = "periodEndDate") String periodEndDate)
```

Example `getEligiblePromotions`:


```nolang
@POST() abstract Result<PromotionsResponse> getEligiblePromotions(@Url() String url, @Body() PromotionsRequest requestBody)
```

Example `enrollInPromotion`:


```nolang
@POST() abstract Result<EnrollPromotionsResponse> enrollInPromotion(@Url() String url, @Body() PromotionsRequest requestBody)
```

Example `unenrollPromotion`:


```nolang
@POST() abstract Result<UnenrollPromotionResponse> unenrollPromotion(@Url() String url, @Body() PromotionsRequest requestBody)
```

Example `getVouchers`:


```nolang
@GET() abstract Result<VoucherResult> getVouchers(@Url() String url, @Query(value = "voucherStatus") String voucherStatus, @Query(value = "pageNumber") Integer pageNumber, @Query(value = "productId") String productId, @Query(value = "productCategoryId") String productCategoryId, @Query(value = "productName") String productName, @Query(value = "productCategoryName") String productCategoryName)
```

