---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 008f7118f77d06ed7e75ea85a1dbc4f26dc7a3bb2fac6c1bc9fbb1b8f708bd8b
title: LoyaltyResources Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/loyaltyresources/apex-class-loyaltymanagement-loyaltyresources.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-loyaltyresources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48c3d68cbb08c6ea5baa6e2a91d2c205f9faa2e4846b233b855025f486772e7c
products:
  - Loyalty Management
---

# LoyaltyResources Class

A class that executes a loyalty action and returns a result. Takes the input classes as input and returns the objects of output classes.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[LoyaltyResources Methods](#loyaltyresources-methods)**  


## LoyaltyResources Methods

The following are methods for `LoyaltyResources`.

**note:** Methods in the `LoyaltyResources` class support processing up to 200 records per invocation. This class predates the [Invocable.Action](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Invocable_Action.htm) Apex wrapper, which supports up to 2000 records per invocation and is the recommended approach for invoking loyalty actions.

-   **[changeTier(changeTierList)](#changetierchangetierlist)**  


    Use this method to change the tier for a loyalty program member.

-   **[creditPoints(creditPointsList)](#creditpointscreditpointslist)**  


    Use this method to credit loyalty points to a loyalty program member’s balance.

-   **[debitPoints(debitPointsList)](#debitpointsdebitpointslist)**  


    Use this method to debit loyalty points from a loyalty program member’s balance.

-   **[getLoyaltyPromotionBasedOnSalesforceCDP(loyaltyPromotionInputList)](#getloyaltypromotionbasedonsalesforcecdployaltypromotioninputlist)**  


    Use this method to retrieve promotions that are eligible for a member based on the member's market segment.

-   **[getLoyaltyPromotions(loyaltyPromotionInputList)](#getloyaltypromotionsloyaltypromotioninputlist)**  


    Use this method to retrieve active promotions that are eligible for a transaction journal. The action can process accrual or redemption transactions.

-   **[getPointsBalance(memberPointBalanceList)](#getpointsbalancememberpointbalancelist)**  


    Use this method to retrieve the loyalty points balance for a loyalty program member.

-   **[getTier(memberTierList)](#gettiermembertierlist)**  


    Use this method to retrieve the current tier for a loyalty program member.

-   **[issueVoucher(issueVoucherList)](#issuevoucherissuevoucherlist)**  


    Use this method to issue a voucher for a loyalty program member.

-   **[transferMemberPointsToGroups(transferMemberPointsToGroupsList)](#transfermemberpointstogroupstransfermemberpointstogroupslist)**  


    Use this method to transfer points from an individual member or a corporate member to the member's associated group.

-   **[updateProgressForCumulativePromotionUsage(updateCumulativeUsageCompletedInputList)](#updateprogressforcumulativepromotionusageupdatecumulativeusagecompletedinputlist)**  


    Use this method to update the progress made by a loyalty program member towards attaining a Cumulative type promotion.


### `changeTier(changeTierList)`

Use this method to change the tier for a loyalty program member.

#### Signature

`public static List<LoyaltyManagement.ChangeTierOutput> changeTier(List<LoyaltyManagement.ChangeTierInput> changeTierList)`



#### Parameters

**_changeTierList_**

Type: List\<[LoyaltyManagement.ChangeTierInput](https://developer.salesforce.com/docs/marketing/loyalty-api/changetierinput/apex-class-loyaltymanagement-changetierinput.md#changetierinput-class)>

Set of inputs to change the tier for a loyalty program member.

#### Return Value

Type: List\<[LoyaltyManagement.ChangeTierOutput](https://developer.salesforce.com/docs/marketing/loyalty-api/changetieroutput/apex-class-loyaltymanagement-changetieroutput.md#changetieroutput-class)>

### `creditPoints(creditPointsList)`

Use this method to credit loyalty points to a loyalty program member’s balance.

#### Signature

`public static List<LoyaltyManagement.CreditPointsOutput> creditPoints(List<LoyaltyManagement.PointsInput> creditPointsList)`



#### Parameters

**_creditPointsList_**

Type: List\<[LoyaltyManagement.PointsInput](https://developer.salesforce.com/docs/marketing/loyalty-api/pointsinput/apex-class-loyaltymanagement-pointsinput.md#pointsinput-class)>

Set of inputs to credit points to a loyalty program member’s balance.

#### Return Value

Type: List\<[LoyaltyManagement.CreditPointsOutput](https://developer.salesforce.com/docs/marketing/loyalty-api/creditpointsoutput/apex-class-loyaltymanagement-creditpointsoutput.md#creditpointsoutput-class)>

### `debitPoints(debitPointsList)`

Use this method to debit loyalty points from a loyalty program member’s balance.

#### Signature

`public static List<LoyaltyManagement.DebitPointsOutput> debitPoints(List<LoyaltyManagement.PointsInput> debitPointsList)`



#### Parameters

**_debitPointsList_**

Type: List\<[LoyaltyManagement.PointsInput](https://developer.salesforce.com/docs/marketing/loyalty-api/pointsinput/apex-class-loyaltymanagement-pointsinput.md#pointsinput-class)t>

Set of inputs to debit points from a loyalty program member’s balance.

#### Return Value

Type: List\<[LoyaltyManagement.DebitPointsOutput](https://developer.salesforce.com/docs/marketing/loyalty-api/debitpointsoutput/apex-class-loyaltymanagement-debitpointsoutput.md#debitpointsoutput-class)>

### `getLoyaltyPromotionBasedOnSalesforceCDP(loyaltyPromotionInputList)`

Use this method to retrieve promotions that are eligible for a member based on the member's market segment.

#### Signature

`public static List<LoyaltyManagement.CdpBasedLoyaltyPromotionOutput> getLoyaltyPromotionBasedOnSalesforceCDP(List<LoyaltyManagement.CdpBasedLoyaltyPromotionInput> loyaltyPromotionInputList)`



#### Parameters

**_loyaltyPromotionInputList_**

Type: List\<[LoyaltyManagement.CdpBasedLoyaltyPromotionInput](https://developer.salesforce.com/docs/marketing/loyalty-api/cdpbasedloyaltypromotioninput/apex-class-loyaltymanagement-cdpbasedloyaltypromotioninput.md#cdpbasedloyaltypromotioninput-class)>

Set of inputs to retrieve promotions for a member based on the member's market segment.

#### Return Value

Type: List\<[LoyaltyManagement.CdpBasedLoyaltyPromotionOutput](https://developer.salesforce.com/docs/marketing/loyalty-api/cdpbasedloyaltypromotionoutput/apex-class-loyaltymanagement-cdpbasedloyaltypromotionoutput.md#cdpbasedloyaltypromotionoutput-class)>

### `getLoyaltyPromotions(loyaltyPromotionInputList)`

Use this method to retrieve active promotions that are eligible for a transaction journal. The action can process accrual or redemption transactions.

#### Signature

`public static List<LoyaltyManagement.LoyaltyPromotionOutput> getLoyaltyPromotions(List<LoyaltyManagement.LoyaltyPromotionInput> loyaltyPromotionInputList)`



#### Parameters

**_loyaltyPromotionInputList_**

Type: List\<[LoyaltyManagement.LoyaltyPromotionInput](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltypromotioninput/apex-class-loyaltymanagement-loyaltypromotioninput.md#loyaltypromotioninput-class)>

Set of inputs to retrieve active promotions for a transaction journal.

#### Return Value

Type: List\<[LoyaltyManagement.LoyaltyPromotionOutput](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltypromotionoutput/apex-class-loyaltymanagement-loyaltypromotionoutput.md#loyaltypromotionoutput-class)>

### `getPointsBalance(memberPointBalanceList)`

Use this method to retrieve the loyalty points balance for a loyalty program member.

#### Signature

`public static List<LoyaltyManagement.MemberPointBalanceOutput> getPointsBalance(List<LoyaltyManagement.MemberPointBalanceInput> memberPointBalanceList)`



#### Parameters

**_memberPointBalanceList_**

Type: List\<[LoyaltyManagement.MemberPointBalanceInput](https://developer.salesforce.com/docs/marketing/loyalty-api/memberpointbalanceinput/apex-class-loyaltymanagement-memberpointbalanceinput.md#memberpointbalanceinput-class)>

Set of inputs to get the loyalty points balance for a loyalty program member’s balance.

#### Return Value

Type: List\<[LoyaltyManagement.MemberPointBalanceOutput](https://developer.salesforce.com/docs/marketing/loyalty-api/memberpointbalanceoutput/apex-class-loyaltymanagement-memberpointbalanceoutput.md#memberpointbalanceoutput-class)>

### `getTier(memberTierList)`

Use this method to retrieve the current tier for a loyalty program member.

#### Signature

`public static List<LoyaltyManagement.MemberTierOutput> getTier(List<LoyaltyManagement.MemberTierInput> memberTierList)`



#### Parameters

**_memberTierList_**

Type: List\<[loyalty_management.MemberTierInput](https://developer.salesforce.com/docs/marketing/loyalty-api/membertierinput/apex-class-loyaltymanagement-membertierinput.md#membertierinput-class)>

Set of inputs to retrieve the current tier for a given loyalty program member.

#### Return Value

Type: List\<[loyalty_management.MemberTierOutput](https://developer.salesforce.com/docs/marketing/loyalty-api/membertieroutput/apex-class-loyaltymanagement-membertieroutput.md#membertieroutput-class)>

### `issueVoucher(issueVoucherList)`

Use this method to issue a voucher for a loyalty program member.

#### Signature

`public static List<LoyaltyManagement.IssueVoucherOutput> issueVoucher(List<LoyaltyManagement.IssueVoucherInput> issueVoucherList)`



#### Parameters

**_issueVoucherList_**

Type: List\<[loyalty_management.IssueVoucherInput](https://developer.salesforce.com/docs/marketing/loyalty-api/issuevoucherinput/apex-class-loyaltymanagement-issuevoucherinput.md#issuevoucherinput-class)>

Set of inputs to issue a voucher.

#### Return Value

Type: List\<[loyalty_management.IssueVoucherOutput](https://developer.salesforce.com/docs/marketing/loyalty-api/issuevoucheroutput/apex-class-loyaltymanagement-issuevoucheroutput.md#issuevoucheroutput-class)>

### `transferMemberPointsToGroups(transferMemberPointsToGroupsList)`

Use this method to transfer points from an individual member or a corporate member to the member's associated group.

#### Signature

`public static List<LoyaltyManagement.LoyaltyActionResult> transferMemberPointsToGroups(List<LoyaltyManagement.TransferMemberPointsToGroupsInput> transferMemberPointsToGroupsList)`



#### Parameters

**_transferMemberPointsToGroupsList_**

Type: List\<[loyalty_management.TransferMemberPointsToGroupsInput](https://developer.salesforce.com/docs/marketing/loyalty-api/transfermemberpointstogroupsinput/apex-class-loyaltymanagement-transfermemberpointstogroupsinput.md#transfermemberpointstogroupsinput-class)>

Set of inputs to transfer points from an individual member or a corporate member.

#### Return Value

Type: List\<[loyalty_management.LoyaltyActionResult](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltyactionresult/apex-class-loyaltymanagement-loyaltyactionresult.md#loyaltyactionresult-class)>

### `updateProgressForCumulativePromotionUsage(updateCumulativeUsageCompletedInputList)`

Use this method to update the progress made by a loyalty program member towards attaining a Cumulative type promotion.

#### Signature

`public static List<LoyaltyManagement.UpdateCumulativeUsageCompletedOutput> updateProgressForCumulativePromotionUsage(List<LoyaltyManagement.UpdateCumulativeUsageCompletedInput> updateCumulativeUsageCompletedInputList)`



#### Parameters

**_updateCumulativeUsageCompletedInputList_**

Type: List\<[LoyaltyManagement.UpdateCumulativeUsageCompletedInput](https://developer.salesforce.com/docs/marketing/loyalty-api/updatecumulativeusagecompletedinput/apex-class-loyaltymanagement-updatecumulativeusagecompletedinput.md#updatecumulativeusagecompletedinput-class)>

Set of inputs to update the progress for a Cumulative type promotion.

#### Return Value

Type: List\<[LoyaltyManagement.UpdateCumulativeUsageCompletedOutput](https://developer.salesforce.com/docs/marketing/loyalty-api/updatecumulativeusagecompletedoutput/apex-class-loyaltymanagement-updatecumulativeusagecompletedoutput.md#updatecumulativeusagecompletedoutput-class)>

