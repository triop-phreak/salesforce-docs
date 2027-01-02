---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb51c52e7003d6b8f565c2e74e91a752b6265a0ff519c1e71f98325bae36c617
title: TransferMemberPointsToGroupsInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/transfermemberpointstogroupsinput/apex-class-loyaltymanagement-transfermemberpointstogroupsinput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-transfermemberpointstogroupsinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68cb886622124ea7683ad9b597a8abd4f9cd78fdd02b674f5b15437d78bd27bf
products:
  - Loyalty Management
---

# TransferMemberPointsToGroupsInput Class

Use this class to transfer points from an individual member or a corporate member to the member's associated group. This class receives the input parameter values for the Transfer Member Points To Groups action.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

## Example


```apex

public static void transferPointsToGroupsTest(){

   //Create a list with LoyaltyManagement.TransferMemberPointsToGroupsInput as a datatype
   List<LoyaltyManagement.TransferMemberPointsToGroupsInput> transferPointsList = 
      new List<LoyaltyManagement.TransferMemberPointsToGroupsInput>();

   //Create an instance of transferPointsList to set the transaction journal ID as input
   transferPointsList.add(new LoyaltyManagement.TransferMemberPointsToGroupsInputBuilder()
      .setJournalId('0lVT10000008CnlMAE')
      .build());

   //Pass the list to the LoyaltyResources.transferMemberPointsToGroups() interface.
   //Store the output returned by the interface in an instance of the 'LoyaltyActionResult' object
   List<LoyaltyManagement.LoyaltyActionResult> transferResults = 
      LoyaltyManagement.LoyaltyResources.transferMemberPointsToGroups(transferPointsList);

   //Return the status of the Apex call
   System.debug('Transfer points to groups is successful:'+ transferResults.get(0).isSuccess());
}
```

