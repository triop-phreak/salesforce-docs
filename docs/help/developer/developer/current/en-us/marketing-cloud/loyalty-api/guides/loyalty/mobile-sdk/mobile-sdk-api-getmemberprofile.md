---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e0197ba1420e5cd3dfaff49724937528c2fc2dce7ccff681a023eba7987f389
title: Member Profile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-api-getmemberprofile.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-getmemberprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03dfc31713d958164e4c8c9daa04bcd2e6b49f00ce4e03e2def80f2f90ae7630
products:
  - Loyalty Management
---

# Member Profile

Get the profile details of a loyalty program member, while asynchronously requesting data from the Member Profile API.

## Resource


```java
getMemberProfile(for:version:devMode:)
```

## Signature


```java
public func getMemberProfile(
    for memberId: String,
    version: String = LoyaltyAPIVersion.defaultVersion,
    devMode: Bool = false) async throws -> ProfileModel
```

## Input Parameters

|Parameter|Type|Description|Required or Optional|
|---------|----|-----------|--------------------|
|`devMode`|Boolean|Indicates whether the request is run in developer mode `(true)` or not `(false)`.|Optional|
|`memberId`|String|Identifier of the member whose benefits are being retrieved.|Required|
|`version`|String|Version of the API. The request body is available in version 55.0 and later.|Optional|

## Return Value

A ProfileModel instance of type:


```html
public struct ProfileModel : Codable

```

## Sample Output


```java
{
    "additionalLoyaltyProgramMemberFields": {
        "City__c": null,
        "Age__c": null,
        "Anniversary__c": null,
        "ReferredMemberPromotion__c": null,
        "DateOfBirth__c": null,
        "Hobbies__c": null,
        "Gender__c": null,
        "SeedData__c": false,
        "Income__c": null,
        "State__c": null,
        "B2CRetail_Most_Recent_Survey_Email_Date__c": null
    },
    "associatedAccount": null,
    "associatedContact": {
        "contactId": "0034x00001EhiXSAAZ",
        "email": "ab@gmail.com",
        "firstName": "Aman",
        "lastName": "Bindal"
    },
    "canReceivePartnerPromotions": true,
    "canReceivePromotions": true,
    "enrollmentChannel": "Email",
    "enrollmentDate": "2022-01-01",
    "groupCreatedByMember": null,
    "groupName": null,
    "lastActivityDate": null,
    "loyaltyProgramMemberId": "0lM4x000000LECAEA4",
    "loyaltyProgramName": "NTO Insider",
    "memberCurrencies": [
        {
            "additionalLoyaltyMemberCurrencyFields": {},
            "escrowPointsBalance": 0.0,
            "expirablePoints": 0.0,
            "lastAccrualProcessedDate": null,
            "lastEscrowProcessedDate": null,
            "lastExpirationProcessRunDate": null,
            "lastPointsAggregationDate": null,
            "lastPointsResetDate": null,
            "loyaltyMemberCurrencyName": "Reward Points",
            "loyaltyProgramCurrencyId": "0lc4x000000L1bmAAC",
            "loyaltyProgramCurrencyName": null,
            "memberCurrencyId": "0lz4x000000LC3nAAG",
            "nextQualifyingPointsResetDate": null,
            "pointsBalance": 17850,
            "qualifyingPointsBalanceBeforeReset": 0.0,
            "totalEscrowPointsAccrued": 0.0,
            "totalEscrowRolloverPoints": 0.0,
            "totalPointsAccrued": 0.0,
            "totalPointsExpired": 0.0,
            "totalPointsRedeemed": 0.0
        },
        {
            "additionalLoyaltyMemberCurrencyFields": {},
            "escrowPointsBalance": 0.0,
            "expirablePoints": 0.0,
            "lastAccrualProcessedDate": null,
            "lastEscrowProcessedDate": null,
            "lastExpirationProcessRunDate": null,
            "lastPointsAggregationDate": null,
            "lastPointsResetDate": null,
            "loyaltyMemberCurrencyName": "Tier Points",
            "loyaltyProgramCurrencyId": "0lc4x000000L1bnAAC",
            "loyaltyProgramCurrencyName": null,
            "memberCurrencyId": "0lz4x000000LC3oAAG",
            "nextQualifyingPointsResetDate": "2023-01-01",
            "pointsBalance": 4000,
            "qualifyingPointsBalanceBeforeReset": 0.0,
            "totalEscrowPointsAccrued": 0.0,
            "totalEscrowRolloverPoints": 0.0,
            "totalPointsAccrued": 0.0,
            "totalPointsExpired": 0.0,
            "totalPointsRedeemed": 0.0
        }
    ],
    "memberStatus": "Active",
    "memberTiers": [
        {
            "additionalLoyaltyMemberTierFields": {},
            "areTierBenefitsAssigned": false,
            "loyaltyMemberTierId": "0ly4x000000btVzAAI",
            "loyaltyMemberTierName": "Silver",
            "tierChangeReason": null,
            "tierChangeReasonType": null,
            "tierEffectiveDate": "2022-01-01",
            "tierExpirationDate": "2023-08-31",
            "tierGroupId": "0lt4x000000L1bXAAS",
            "tierGroupName": null,
            "tierId": "0lg4x000000L1bmAAC",
            "tierSequenceNumber": 10
        }
    ],
    "memberType": "Individual",
    "membershipEndDate": "2023-01-01",
    "membershipLastRenewalDate": null,
    "membershipNumber": "Member1",
    "referredBy": null,
    "relatedCorporateMembershipNumber": null,
    "transactionJournalStatementFrequency": "Monthly",
    "transactionJournalStatementLastGeneratedDate": null,
    "transactionJournalStatementMethod": "Mail"
}

```

## Output Parameters

|Property Name|Type|Description|
|-------------|----|-----------|
|`additionalLoyalty​ProgramMemberFields`|Map\<String, Object>|The details of the custom fields added in the loyalty program member object.|
|`associatedAccount`|Codable|The details of the account record that is associated with the loyalty program member.|
|`associatedContact`|Codable|The details of the contact record that is associated with the loyalty program member.|
|`canReceivePartnerPromotions`|Boolean|Indicates whether the loyalty program member can receive partner promotions.|
|`canReceivePromotions`|Boolean|Indicates whether the loyalty program member can receive promotions (`true`) or not (`false`).|
|`enrollmentChannel`|String|The channel used by the member to enroll in the loyalty program.|
|`enrollmentDate`|String|The date on which the member enrolled in the loyalty program.|
|`groupCreatedByMember`|String|The membership number of the loyalty program member who created the group.|
|`groupName`|String|The name of the loyalty program group to which the member belongs.|
|`lastActivityDate`|String|The date on which the member performed their last activity.|
|`loyaltyProgram​MemberId`|String|The ID of the loyalty program member.|
|`loyaltyProgramName`|String|The name of the loyalty program.|
|`memberCurrencies`|Codable|The currencies associated with the loyalty program member.|
|`memberStatus`|String|The status of the loyalty program member.|
|`memberTiers`|Codable|The tiers associated with the loyalty program member.|
|`memberType`|String|The type of loyalty program member.|
|`membershipEndDate`|String|The date on which the membership ends.|
|`membershipLast​RenewalDate`|String|The date on which the loyalty program member last renewed their membership.|
|`membershipNumber`|String|The membership number of the loyalty program member.|
|`referredBy`|String|The membership number of the loyalty program member who referred the member to the loyalty program.|
|`relatedCorporate​MembershipNumber`|String|The membership number of the Corporate type loyalty program member associate with the member.|
|`transactionJournal​StatementFrequency`|String|The frequency at which transaction journal statements must be delivered to the member. Possible values are `Monthly` or `Quarterly`.|
|`transactionJournal​StatementLastGeneratedDate`|String|The date on which the member's last transaction journal statement was generated.|
|`transactionJournal​StatementMethod`|String|The method used to deliver transaction journal statements to the member.|

