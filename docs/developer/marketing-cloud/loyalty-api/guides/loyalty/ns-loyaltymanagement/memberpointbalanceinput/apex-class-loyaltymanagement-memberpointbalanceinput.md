---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b1716a7d17a81702991ecdce909b9504fd9ffec4e6bdc8277073b4659eeefd2
title: MemberPointBalanceInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/memberpointbalanceinput/apex-class-loyaltymanagement-memberpointbalanceinput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-memberpointbalanceinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6d36cf66aac41f991e5ea8cbed3af0c50f0cd6d2fb5309f4a0696ae12403abd
products:
  - Loyalty Management
---

# MemberPointBalanceInput Class

Use this class to retrieve loyalty points balance for a given loyalty program member. This class receives the input parameter values for the Get Member Points action.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

## Example


```apex

public void pointsBalanceTest(){
   //...Create a list with LoyaltyManagement.MemberPointsBalanceInput as a datatype
   List<LoyaltyManagement.MemberPointBalanceInput> memberPointsBalanceList = new List<LoyaltyManagement.MemberPointBalanceInput>();

   //...Create an instance of the list object and set the input values 
   memberPointsBalanceList.add(new LoyaltyManagement.MemberPointBalanceInputBuilder()
      .setLoyaltyProgramMemberId('0lMRM0000002BD12AM')
      .setProgramName('LP01')
      .setProgramCurrencyName('Miles')
      .build());

   //...Pass the list that contains the input values to the LoyaltyResources.getPointsBalance() function.
   //...Store the output returned by the function in the MemberPointsBalanceOutput object
   List<LoyaltyManagement.MemberPointBalanceOutput> pointBalanceActionResults = LoyaltyManagement.LoyaltyResources.getPointsBalance(memberPointsBalanceList);
   System.debug('Get Member Point Balance Successful Operation:'+ pointBalanceActionResults.get(0));
   System.debug('Points balance : ' + pointBalanceActionResults.get(0).getPoints());
}
```

