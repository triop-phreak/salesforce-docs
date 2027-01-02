---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f18c44cb04d2d5a4d7aaa99ed5c88781fde0ec598e0019288f013543a01a2efd
title: LoyaltyPromotionInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/loyaltypromotioninput/apex-class-loyaltymanagement-loyaltypromotioninput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-loyaltypromotioninput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b39cf8b202436ef2337e5ee0a92c5bf073ad350e630185dedbb340e27b7075ff
products:
  - Loyalty Management
---

# LoyaltyPromotionInput Class

Use this class to retrieve active promotions that are eligible for a transaction journal. The action can process accrual or redemption transactions. This class receives the input parameter values for the Loyalty Promotion action.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

## Example


```apex

public static void getLoyaltyPromotionsTest() {
   //...Create a list with 'LoyaltyManagement.LoyaltyPromotionInput' as a datatype
   List<LoyaltyManagement.LoyaltyPromotionInput> loyaltyPromotionInputList = new List<LoyaltyManagement.LoyaltyPromotionInput>();

   //...Create an instance of the list object and set the input values 
   loyaltyPromotionInputList.add(new LoyaltyManagement.LoyaltyPromotionInput input = new LoyaltyManagement.LoyaltyPromotionInputBuilder()
      .setJournalId('0lVRM0000004DH22AM')
      .build());

   //...Pass the list that contains the input values to the 'LoyaltyResources.getLoyaltyPromotions()' function.
   //...Store the output returned by the function in the 'LoyaltyPromotionOutput' object
   List<LoyaltyManagement.LoyaltyPromotionOutput> results = LoyaltyManagement.LoyaltyResources.getLoyaltyPromotions(loyaltyPromotionInputList);
   System.debug('Get Loyalty Promotions:'+ results.get(0).isSuccess());
}
```

