---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5dac0652b78cecd3dae08512f1b612a861b25216ee94d1308e40df35c6287b97
title: CdpBasedLoyaltyPromotionInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/cdpbasedloyaltypromotioninput/apex-class-loyaltymanagement-cdpbasedloyaltypromotioninput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-cdpbasedloyaltypromotioninput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3227fe0175d142cbcd381f56df4b730374dcfcf1b4e7674b9c3b072abe3aded5
products:
  - Loyalty Management
---

# CdpBasedLoyaltyPromotionInput Class

Use this class to retrieve promotions that are eligible for a member based on the member’s market segment. This class receives the input parameter values for the Data Cloud based Loyalty Promotion action.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

## Example


```apex

public static void getCdpBasedLoyaltyPromotionsTest() {
   //...Create a list with LoyaltyManagement.CdpBasedLoyaltyPromotionInput as a datatype
   List<LoyaltyManagement.CdpBasedLoyaltyPromotionInput> loyaltyPromotionInputList = new List<LoyaltyManagement.CdpBasedLoyaltyPromotionInput>();

   //...Create an instance of the list object and set the input values 
   loyaltyPromotionInputList.add(new LoyaltyManagement.CdpBasedLoyaltyPromotionInput input = new LoyaltyManagement.CdpBasedLoyaltyPromotionInputBuilder()
      .setMemberId('0lMRM0000002BD12AM')
      .setPromotions(new List<sObject>{'0c8R000000002MqIAI', '0c8R000000002PqIAI'})
      .build());

   //...Pass the list that contains the input values to the LoyaltyResources.getLoyaltyPromotionBasedOnSalesforceCDP() function.
   //...Store the output returned by the function in the CdpBasedLoyaltyPromotionOutput object
   List<LoyaltyManagement.CdpBasedLoyaltyPromotionOutput> results = LoyaltyManagement.LoyaltyResources.getLoyaltyPromotionBasedOnSalesforceCDP(loyaltyPromotionInputList);
   System.debug('Get Cdp Based Promotions:'+ results.get(0).isSuccess());
}
```

