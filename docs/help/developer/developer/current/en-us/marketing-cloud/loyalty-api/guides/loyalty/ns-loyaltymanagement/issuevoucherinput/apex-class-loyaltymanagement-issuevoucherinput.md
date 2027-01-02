---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de09fa391c7ae089e41d9fa3cea711a32b45246918adcce9e7ff1e4249c8d6d3
title: IssueVoucherInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/issuevoucherinput/apex-class-loyaltymanagement-issuevoucherinput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-issuevoucherinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68b3be9eaffadd6d9f4ac4ea1484f0cbf6e35e40145315d255c25f105793a5de
products:
  - Loyalty Management
---

# IssueVoucherInput Class

Use this class to issue a voucher to a loyalty program member. This class receives the input parameter values for the Issue Voucher action.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

## Example


```apex

public void issueVoucherTest(){
   //...Create a list with LoyaltyManagement.IssueVoucherInput as a datatype
   List<LoyaltyManagement.IssueVoucherInput> issueVoucherList = new List<LoyaltyManagement.IssueVoucherInput>();

   //...Create an instance of the list object and set the input values 
   issueVoucherList.add(new LoyaltyManagement.IssueVoucherInputBuilder().setLoyaltyProgramMemberId('0lMRM0000002BD12AM')
      .setProgramName('LP01')
      .setVoucherDefinitionName('V1')
      .setVoucherCode('demoCode')
      .setJournalId('0lVRM0000004DH22AM')
      .build());

   //...Pass the list that contains the input values to the LoyaltyResources.issueVoucher() function.
   //...Store the output returned by the function in the IssueVoucherOutput object
   List<LoyaltyManagement.IssueVoucherOutput> issueVoucherActionResults = LoyaltyManagement.LoyaltyResources.issueVoucher(issueVoucherList);
   System.debug('Issue Voucher Successful Operation:'+ issueVoucherActionResults.get(0));
}
```

