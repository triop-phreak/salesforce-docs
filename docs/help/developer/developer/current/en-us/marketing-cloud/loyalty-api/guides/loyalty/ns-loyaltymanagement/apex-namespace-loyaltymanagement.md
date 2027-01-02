---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5fad4445e6b97ff558c484c2ed00166813e082e37a5950dbc2b3698bcaef041
title: LoyaltyManagement Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/apex-namespace-loyaltymanagement.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-namespace-loyaltymanagement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f823b84273a3bdeade598ea4bc8c2d34149347d9552c445a37267108f562d8d
products:
  - Loyalty Management
---

# LoyaltyManagement Namespace

The `LoyaltyManagement` namespace provides Apex classes and methods to run the Loyalty Management actions.

Use the developer console to invoke these classes and methods. For more information, see [Open the Developer Console](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_opening.htm&type=5).

**tip:** You can also choose to use the classes and methods of the [Invocable](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Invocable.htm) namespace to call the Loyalty Management invocable actions from Apex.

The following are the classes in the `LoyaltyManagement` namespace.

-   **[CdpBasedLoyaltyPromotionInput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/cdpbasedloyaltypromotioninput/apex-class-loyaltymanagement-cdpbasedloyaltypromotioninput.md#cdpbasedloyaltypromotioninput-class)**  


    Use this class to retrieve promotions that are eligible for a member based on the member’s market segment. This class receives the input parameter values for the Data Cloud based Loyalty Promotion action.

-   **[CdpBasedLoyaltyPromotionInputBuilder Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/cdpbasedloyaltypromotioninputbuilder/apex-class-loyaltymanagement-cdpbasedloyaltypromotioninputbuilder.md#cdpbasedloyaltypromotioninputbuilder-class)**  


    Contains methods to build an instance of the `LoyaltyManagement.CdpBasedLoyaltyPromotionInput` class.

-   **[CdpBasedLoyaltyPromotionOutput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/cdpbasedloyaltypromotionoutput/apex-class-loyaltymanagement-cdpbasedloyaltypromotionoutput.md#cdpbasedloyaltypromotionoutput-class)**  


    Represents the promotion records that the member is eligible for based on the member's Data Cloud market segment.

-   **[ChangeTierInput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/changetierinput/apex-class-loyaltymanagement-changetierinput.md#changetierinput-class)**  


    Use this class to change the tier for a given loyalty program member. This class receives the input parameter values for the Change Tier action.

-   **[ChangeTierInputBuilder Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/changetierinputbuilder/apex-class-loyaltymanagement-changetierinputbuilder.md#changetierinputbuilder-class)**  


    Contains methods to build an instance of the `LoyaltyManagement.ChangeTierInput` class.

-   **[ChangeTierOutput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/changetieroutput/apex-class-loyaltymanagement-changetieroutput.md#changetieroutput-class)**  


    Represents the changed tier details for a loyalty program member.

-   **[CreditPointsOutput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/creditpointsoutput/apex-class-loyaltymanagement-creditpointsoutput.md#creditpointsoutput-class)**  


    Represents the details of points credited to a loyalty program member’s balance.

-   **[DebitPointsOutput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/debitpointsoutput/apex-class-loyaltymanagement-debitpointsoutput.md#debitpointsoutput-class)**  


    Represents the details of points debited from a loyalty program member’s balance.

-   **[GetMemberActiveSegmentsInput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/getmemberactivesegmentsinput/apex-class-loyaltymanagement-getmemberactivesegmentsinput.md#getmemberactivesegmentsinput-class)**  


    Use this class to retrieve active Data Cloud market segments that a loyalty program member is part of. This class receives the input parameter values for the Get Member's Active Segments action.

-   **[GetMemberActiveSegmentsInputBuilder Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/getmemberactivesegmentsinputbuilder/apex-class-loyaltymanagement-getmemberactivesegmentsinputbuilder.md#getmemberactivesegmentsinputbuilder-class)**  


    Contains methods to build an instance of the `LoyaltyManagement.GetMemberActiveSegmentsInput` class.

-   **[GetMemberActiveSegmentsOutput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/getmemberactivesegmentsoutput/apex-class-loyaltymanagement-getmemberactivesegmentsoutput.md#getmemberactivesegmentsoutput-class)**  


    Represents the ist of the active segment IDs that the specified loyalty program member is a part of.

-   **[IssueVoucherInput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/issuevoucherinput/apex-class-loyaltymanagement-issuevoucherinput.md#issuevoucherinput-class)**  


    Use this class to issue a voucher to a loyalty program member. This class receives the input parameter values for the Issue Voucher action.

-   **[IssueVoucherInputBuilder Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/issuevoucherinputbuilder/apex-class-loyaltymanagement-issuevoucherinputbuilder.md#issuevoucherinputbuilder-class)**  


    Contains methods to build an instance of the `LoyaltyManagement.IssueVoucherInput` class.

-   **[IssueVoucherOutput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/issuevoucheroutput/apex-class-loyaltymanagement-issuevoucheroutput.md#issuevoucheroutput-class)**  


    Represents the voucher ID issued to a loyalty program member.

-   **[LoyaltyActionError Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/loyaltyactionerror/apex-class-loyaltymanagement-loyaltyactionerror.md#loyaltyactionerror-class)**  


    A class that contains the errors related to the execution of a Loyalty Management action.

-   **[LoyaltyActionResult Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/loyaltyactionresult/apex-class-loyaltymanagement-loyaltyactionresult.md#loyaltyactionresult-class)**  


    A class that contains the result returned by a loyalty action.

-   **[LoyaltyPromotionInput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/loyaltypromotioninput/apex-class-loyaltymanagement-loyaltypromotioninput.md#loyaltypromotioninput-class)**  


    Use this class to retrieve active promotions that are eligible for a transaction journal. The action can process accrual or redemption transactions. This class receives the input parameter values for the Loyalty Promotion action.

-   **[LoyaltyPromotionInputBuilder Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/loyaltypromotioninputbuilder/apex-class-loyaltymanagement-loyaltypromotioninputbuilder.md#loyaltypromotioninputbuilder-class)**  


    Contains methods to build an instance of the `LoyaltyManagement.LoyaltyPromotionInput` class.

-   **[LoyaltyPromotionOutput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/loyaltypromotionoutput/apex-class-loyaltymanagement-loyaltypromotionoutput.md#loyaltypromotionoutput-class)**  


    Represents the active promotions based on the specified transaction journal.

-   **[LoyaltyResources Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/loyaltyresources/apex-class-loyaltymanagement-loyaltyresources.md#loyaltyresources-class)**  


    A class that executes a loyalty action and returns a result. Takes the input classes as input and returns the objects of output classes.

-   **[MemberPointBalanceInput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/memberpointbalanceinput/apex-class-loyaltymanagement-memberpointbalanceinput.md#memberpointbalanceinput-class)**  


    Use this class to retrieve loyalty points balance for a given loyalty program member. This class receives the input parameter values for the Get Member Points action.

-   **[MemberPointBalanceInputBuilder Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/memberpointbalanceinputbuilder/apex-class-loyaltymanagement-memberpointbalanceinputbuilder.md#memberpointbalanceinputbuilder-class)**  


    Contains methods to build an instance of the `LoyaltyManagement.MemberPointsBalanceInput` class.

-   **[MemberPointBalanceOutput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/memberpointbalanceoutput/apex-class-loyaltymanagement-memberpointbalanceoutput.md#memberpointbalanceoutput-class)**  


    Represents the loyalty points balance for a specified loyalty program member.

-   **[MemberTierInput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/membertierinput/apex-class-loyaltymanagement-membertierinput.md#membertierinput-class)**  


    Use this class to retrieve the current tier for a specified loyalty program member. This class receives the input parameter values for the Get Member Tier action.

-   **[MemberTierInputBuilder Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/membertierinputbuilder/apex-class-loyaltymanagement-membertierinputbuilder.md#membertierinputbuilder-class)**  


    Contains methods to build an instance of the `LoyaltyManagement.MemberTierInput` class.

-   **[MemberTierOutput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/membertieroutput/apex-class-loyaltymanagement-membertieroutput.md#membertieroutput-class)**  


    Represents the tier details for a specified loyalty program member.

-   **[PointsInput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/pointsinput/apex-class-loyaltymanagement-pointsinput.md#pointsinput-class)**  


    Use this class to credit loyalty points to a loyalty program member’s balance or debit loyalty points from a loyalty program member’s balance. This class receives the input parameter values for the Credit and Debit point actions.

-   **[PointsInputBuilder Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/pointsinputbuilder/apex-class-loyaltymanagement-pointsinputbuilder.md#pointsinputbuilder-class)**  


    Contains methods to build an instance of the `LoyaltyManagement.PointsInput` class.

-   **[TransferMemberPointsToGroupsInput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/transfermemberpointstogroupsinput/apex-class-loyaltymanagement-transfermemberpointstogroupsinput.md#transfermemberpointstogroupsinput-class)**  


    Use this class to transfer points from an individual member or a corporate member to the member's associated group. This class receives the input parameter values for the Transfer Member Points To Groups action.

-   **[TransferMemberPointsToGroupsInputBuilder Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/transfermemberpointstogroupsinputbuilder/apex-class-loyaltymanagement-transfermemberpointstogroupsinputbuilder.md#transfermemberpointstogroupsinputbuilder-class)**  


    Contains methods to build an instance of the `LoyaltyManagement.TransferMemberPointsToGroupsInput` class.

-   **[UpdateCumulativeUsageCompletedInput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/updatecumulativeusagecompletedinput/apex-class-loyaltymanagement-updatecumulativeusagecompletedinput.md#updatecumulativeusagecompletedinput-class)**  


    Use this class to update the progress made by a loyalty program member towards attaining a Cumulative type promotion. The action creates a Loyalty Program Member Promotion record if the promotion isn't associated with the member. This class receives the input parameter values for the Update Cumulative Usage Completed action.

-   **[UpdateCumulativeUsageCompletedOutput Class](https://developer.salesforce.com/docs/marketing/loyalty-api/ns-loyaltymanagement/updatecumulativeusagecompletedoutput/apex-class-loyaltymanagement-updatecumulativeusagecompletedoutput.md#updatecumulativeusagecompletedoutput-class)**  


    Represents the details of the progress made by a loyalty program member towards attaining a Cumulative type promotion.


