---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93081aade369d2845fa1843864479eb14dbaf05f59c9758206e7d55184555269
title: UpdateCumulativeUsageCompletedInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/updatecumulativeusagecompletedinput/apex-class-loyaltymanagement-updatecumulativeusagecompletedinput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-updatecumulativeusagecompletedinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70ad92df27552bdc509fcf2a3e1acdf553f008f8a9108746046a74151f727e26
products:
  - Loyalty Management
---

# UpdateCumulativeUsageCompletedInput Class

Use this class to update the progress made by a loyalty program member towards attaining a Cumulative type promotion. The action creates a Loyalty Program Member Promotion record if the promotion isn't associated with the member. This class receives the input parameter values for the Update Cumulative Usage Completed action.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

## Example


```nolang

public static void updateProgressForCumulativePromotionUsageTest() {

   //Create a list with LoyaltyManagement.UpdateCumulativeUsageCompletedInput as a datatype
   List<LoyaltyManagement.UpdateCumulativeUsageCompletedInput> updateCumulativeUsageCompletedInputList = 
      new List<LoyaltyManagement.UpdateCumulativeUsageCompletedInput>();

   //Create an instance of LoyaltyManagement.UpdateCumulativeUsageCompletedInput class and set the inputs
   LoyaltyManagement.UpdateCumulativeUsageCompletedInput input = new LoyaltyManagement.UpdateCumulativeUsageCompletedInput('0lMxx00000000EXEAY', '0c8xx00000000BJAAY', 200);
   LoyaltyManagement.UpdateCumulativeUsageCompletedInput input1 = new LoyaltyManagement.UpdateCumulativeUsageCompletedInput('0lMxx00000000G9EAI', '0c8xx00000000BJAAY', 200);
      updateCumulativeUsageCompletedInputList.add(input);
      updateCumulativeUsageCompletedInputList.add(input1);

   //Store the output returned by the interface in an instance of the UpdateCumulativeUsageCompletedOutput object
   List<LoyaltyManagement.UpdateCumulativeUsageCompletedOutput> results = 
      LoyaltyManagement.LoyaltyResources.updateProgressForCumulativePromotionUsage(updateCumulativeUsageCompletedInputList);

   //Return the status of the Apex call
   System.debug('updateProgressForCumulativePromotionUsage Successful Operation:'+ results.get(0).isSuccess());
    }
```

-   **[UpdateCumulativeUsageCompletedInput Constructors](#updatecumulativeusagecompletedinput-constructors)**  


## UpdateCumulativeUsageCompletedInput Constructors

The following are constructors for `UpdateCumulativeUsageCompletedInput`.

-   **[UpdateCumulativeUsageCompletedInput(loyaltyProgramMemberId, promotionId, usageIncrementForCumulativePromotion)](#updatecumulativeusagecompletedinputloyaltyprogrammemberid-promotionid-usageincrementforcumulativepromotion)**  


    Creates an instance of the `LoyaltyManagement.UpdateCumulativeUsageCompletedInput` class.


### `UpdateCumulativeUsageCompletedInput(loyaltyProgramMemberId, promotionId, usageIncrementForCumulativePromotion)`

Creates an instance of the `LoyaltyManagement.UpdateCumulativeUsageCompletedInput` class.

#### Signature

`public UpdateCumulativeUsageCompletedInput(String loyaltyProgramMemberId, String promotionId, Integer usageIncrementForCumulativePromotion)`



#### Parameters

**_loyaltyProgramMemberId_**

Type: String

The ID of the loyalty program member who progress towards attaining a cumulative promotion must be updated. This is a required field.

**_promotionId_**

Type: String

The ID of the Cumulative type promotion for which member's progress must be updated. This is a required field.

**_usageIncrementForCumulativePromotion_**

Type: Integer

The value or quantity that must be added to member's usage towards attaining the promotion. This is a required field.

