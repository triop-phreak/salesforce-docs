---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99422b8fc25390cdbcfcdf8b348374748f0833536b0345769028372328bb93d3
title: PointsInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/pointsinput/apex-class-loyaltymanagement-pointsinput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-pointsinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 922dca0d4aeca0c1aa1bad1c8754d5e80a12934d0c6489b2dd1c22158b01f088
products:
  - Loyalty Management
---

# PointsInput Class

Use this class to credit loyalty points to a loyalty program member’s balance or debit loyalty points from a loyalty program member’s balance. This class receives the input parameter values for the Credit and Debit point actions.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

## Example

This example is to credit loyalty points to a member’s balance:


```apex

public void creditPointsTest(){
   //...Create a list with LoyaltyManagement.PointsInput as a datatype
   List<LoyaltyManagement.PointsInput> creditPointsList = new List<LoyaltyManagement.PointsInput>();

   //...Create an instance of the list object and set the input values 
   creditPointsList.add(new LoyaltyManagement.PointsInputBuilder()
      .setLoyaltyProgramMemberId('0lMRM0000002BD12AM')
      .setProgramName('LP01')
      .setProgramCurrencyName('Miles')
      .setPoints(100)
      .setJournalId('0lVRM0000004DH22AM')
      .build());

   //...Pass the list that contains the input values to the LoyaltyResources.creditPoints() function.
   //...Store the output returned by the function in the CreditPointsOutput object
   List<LoyaltyManagement.CreditPointsOutput> creditPointActionResults = LoyaltyManagement.LoyaltyResources.creditPoints(creditPointsList);
   System.debug('Credit Successful Operation:'+ creditPointActionResults.get(0));
}
```

This example is to debit loyalty points from a member’s balance:


```apex

public void debitPointsTest(){
   //...Create a list with LoyaltyManagement.PointsInput as a datatype
   List<LoyaltyManagement.PointsInput> debitPointsList = new List<LoyaltyManagement.PointsInput>();

   //...Create an instance of the list object and set the input values 
   debitPointsList.add(new LoyaltyManagement.PointsInputBuilder()
      .setLoyaltyProgramMemberId('0lMRM0000002BD12AM')
      .setProgramName('LP01')
      .setProgramCurrencyName('Miles')
      .setPoints(1000)
      .setJournalId('0lVRM0000004COB2A2')
      .build());

   //...Pass the list that contains the input values to the LoyaltyResources.debitPoints() function.
   //...Store the output returned by the function in the DebitPointsOutput object
   List<LoyaltyManagement.DebitPointsOutput> debitPointActionResults = LoyaltyManagement.LoyaltyResources.debitPoints(debitPointsList);
   System.debug('Debit Successful Operation:'+ debitPointActionResults.get(0));
}
```

