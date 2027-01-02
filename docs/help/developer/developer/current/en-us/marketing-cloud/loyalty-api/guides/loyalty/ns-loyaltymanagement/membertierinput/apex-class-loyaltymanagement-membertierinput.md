---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e93ef94ca2fde2cc4378033329bf47dc651a4d230f11024cc3414139d4f2896b
title: MemberTierInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/membertierinput/apex-class-loyaltymanagement-membertierinput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-membertierinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e83888b315ccd27574f1186eb39108f53d5a0379d6c5e20fab3dfe7773c64cf
products:
  - Loyalty Management
---

# MemberTierInput Class

Use this class to retrieve the current tier for a specified loyalty program member. This class receives the input parameter values for the Get Member Tier action.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

## Example


```apex

public void getTierTest(){
   //...Create a list with LoyaltyManagement.MemberTierInput as a datatype
   List<LoyaltyManagement.MemberTierInput> memberTiersList = new List<LoyaltyManagement.MemberTierInput>();

   //...Create an instance of the list object and set the input values 
   memberTiersList.add(new LoyaltyManagement.MemberTierInputBuilder().setLoyaltyProgramMemberId('0lMRM0000002BD12AM')
      .setProgramName('LP01')
      .setTierGroupName('TG1')
      .build());

   //...Pass the list that contains the input values to the LoyaltyResources.getTier() function.
   //...Store the output returned by the function in the MemberTierOutput object
   List<LoyaltyManagement.MemberTierOutput> memberTierActionResults = LoyaltyManagement.LoyaltyResources.getTier(memberTiersList);
   System.debug('Get Member Tier Successful Operation:'+ memberTierActionResults.get(0));
   System.debug('Member Tier : '+ memberTierActionResults.get(0).getMemberTier());
}
```

