---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34848b80b6a7172b933eb6c96630532ee7531527e3f83c522d1e2ade0105ae43
title: Media Cloud Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-cloud-standard-objects-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-cloud-standard-objects-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e79a29a56c2520bd7a302161e0338a3b3ddb84bf65b4efcc32d3c4c50982f09
products:
  - Media
---

# Media Cloud Standard Objects

Use standard objects to work with the Salesforce Media Cloud.

-   **[AdAvailabilityDimensions](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adavailabilitydimensions.md)**  


    Represents references to specific records with common filterable fields between media types. This object is available in API version 59.0 and later.

-   **[AdAvailabilityJob](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adavailabilityjob.md)**  


    Represents the batch job details that populate data in other aggregate tables. This object is available in API version 59.0 and later.

-   **[AdAvailabilityViewConfig](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adavailabilityviewconfig.md)**  


    Represents a configuration that decides how and what type of information is displayed on Media Cloud-specific pages in the org. This object is available in API version 59.0 and later.

-   **[AdAvailableTargetSegment](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adavailabletargetsegment.md)**  


    Represents the junction between ad product and ad target category based on the media type. This object is available in API version 63.0 and later.

-   **[AdAvailableTargetSegmentValue](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adavailabletargetsegmentvalue.md)**  


    Represents a junction between ad available target segment and ad target segment value. This object is available in API version 63.0 and later.

-   **[AdBuyServerAccount](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adbuyserveraccount.md)**  


    Represents a user account in the buy side platform. The user can send RFPs to the seller and can accept, reject, or review proposals. Every proposal in the ad server requires both buyer and seller account details. This object is available in API version 59.0 and later.

-   **[AdCreativeSizeType](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adcreativesizetype.md)**  


    Represents the size of an ad creative such as 728 x 90 pixels. This object is available in API version 54.0 and later.

-   **[AdDemographicCode](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-addemographiccode.md)**  


    Represents the demographic code details of an audience segment. This object is available in API version 60.0 and later.

-   **[AdDigitalAvailability](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-addigitalavailability.md)**  


    Represents the daily, weekly, or monthly view of offered, available, booked, and forecasted units for the Digital media type calendar view. This object is available in API version 59.0 and later.

-   **[AdLinearAvailability](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adlinearavailability.md)**  


    Represents the daily, weekly, or monthly view of offered, available, booked, and forecasted units for the Linear media type calendar view. This object is available in API version 59.0 and later.

-   **[AdOperationJobRun](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adoperationjobrun.md)**  


    Represents the execution details of an ad operation job, such as its type, status, and the associated records. This object is available in API version 67.0 and later.

-   **[AdOperationJobRunOutcome](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adoperationjobrunoutcome.md)**  


    Represents the log details of an ad operation job run, such as its type, status, and the associated records. This object is available in API version 67.0 and later.

-   **[AdOpportunity](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adopportunity.md)**  


    Represents ad slaes specific details of an advertisment campaign opportunity. This object is available in API version 59.0 and later.

-   **[AdOpportunityLineItem](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adopportunitylineitem.md)**  


    Represents a line item in an advertisement opportunity. This object is available in API version 63.0 and later.

-   **[AdOrderItem](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderitem.md)**  


    Represents the advertisement campaign specific details of an ad order item.. This object is available in API version 54.0 and later.

-   **[AdOrderItemAdSpaceSpec](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderitemadspacespec.md)**  


    Represents a junction between an ad order item and an ad space specification. This object is available in API version 62.0 and later.

-   **[AdOrderItemAdSpcSpecLoc](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderitemadspcspecloc.md)**  


    Represents the association between an ad order item and an ad space spec location. This object is available in API version 68.0 and later.

-   **[AdOrderItemCreativeSizeType](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderitemcreativesizetype.md)**  


    Represents a junction between ad order line and an ad creative size, including information about companion creative sizes for each ad creative size and the number of times each parent creative must be served. This object is available in API version 59.0 and later.

-   **[AdOrderItemDeliveryFrequency](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderitemdeliveryfrequency.md)**  


    Represents information about the frequency at which an ad order item must be served. This object is available in API version 64.0 and later.

-   **[AdOrderItemDeliverySchedule](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderitemdeliveryschedule.md)**  


    Represents information about the time period and the days on which the ad order item must be served. This object is available in API version 64.0 and later.

-   **[AdOrderItemPrintIssue](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderitemprintissue.md)**  


    Represents the media print issue for an ad order item. This object is available in API version 56.0 and later.

-   **[AdOrderItemPrmtProduct](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderitemprmtproduct.md)**  


    Represents the products promoted as part of an ad order line item. This object is available in API version 68.0 and later.

-   **[AdOrderItemUnitsSplit](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderitemunitssplit.md)**  


    Represents the split interval of the required units for an ad order line. This object is available in API version 56.0 and later.

-   **[AdOrderLineAdTarget](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderlineadtarget.md)**  


    Represents the selections made by the user against a specific Ad Order Line item for a particular category. This object is available in API version 55.0 and later.

-   **[AdOrderLineHiatus](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderlinehiatus.md)**  


    Represents the hiatus details of the media placement in a order line. This object is available in API version 60.0 and later.

-   **[AdOrderLineTargetExpression](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderlinetargetexpression.md)**  


    Represents the expression that decides the targeting criteria for an ad order line. This object is available in API version 62.0 and later.

-   **[AdOrderLineTargetValue](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adorderlinetargetvalue.md)**  


    Represents the target values that are part of the targeting criteria of the ad order line. This object is available in API version 63.0 and later.

-   **[AdPageLayoutType](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adpagelayouttype.md)**  


    Represents layouts for print, such as magazines and newspapers, or for screens, websites, applications. This object is available in API version 57.0 and later.

-   **[AdProductDefaultTargetCategory](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adproductdefaulttargetcategory.md)**  


    Represents the default ad target category values for an ad product. This object is available in API version 58.0 and later.

-   **[AdProductDefaultTargetValue](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adproductdefaulttargetvalue.md)**  


    Represents a junction between a product and default target value. This object is available in API version 63.0 and later.

-   **[AdProductTargetCategory](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adproducttargetcategory.md)**  


    Represents a junction between a product and a target category. This object is available in API version 55.0 and later.

-   **[AdQuote](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquote.md)**  


    Represents the details of a quote for an advertisement campaign. This object is available in API version 51.0 and later.

-   **[AdQuoteLine](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquoteline.md)**  


    Represents the details of a line item in an advertisement campaign quote. This object is available in API version 51.0 and later.

-   **[AdQuoteLineAdSpaceSpec](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotelineadspacespec.md)**  


    Represents a junction between an ad quote line and an applicable ad space specification. This object is available in API version 63.0 and later.

-   **[AdQuoteLineAdSpcSpecLoc](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotelineadspcspecloc.md)**  


    Represents the ad space specification location associated with an ad quote line. This object is available in API version 68.0 and later.

-   **[AdQuoteLineAdTarget](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotelineadtarget.md)**  


    Represents the selections made by the user against a specific ad quote line item for a particular category. This object is available in API version 55.0 and later.

-   **[AdQuoteLineCreativeSizeType](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotelinecreativesizetype.md)**  


    Represents a junction between ad quote line and an ad creative size, including information about companion creative sizes for each ad creative size and the number of times each parent creative must be served. This object is available in API version 59.0 and later.

-   **[AdQuoteLineDeliveryFrequency](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotelinedeliveryfrequency.md)**  


    Represents information about the frequency at which an ad quote item must be served. This object is available in API version 64.0 and later.

-   **[AdQuoteLineDeliverySchedule](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotelinedeliveryschedule.md)**  


    Represents information about the time period and the days on which the ad quote line must be served. This object is available in API version 64.0 and later.

-   **[AdQuoteLineHiatus](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotelinehiatus.md)**  


    Represents the hiatus period details of a media placement. This object is available in API version 60.0 and later.

-   **[AdQuoteLinePrintIssue](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotelineprintissue.md)**  


    Represents the media print issue for an ad quote item. This object is available in API version 56.0 and later.

-   **[AdQuoteLinePrmtProduct](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotelineprmtproduct.md)**  


    Represents the SKUs promoted for the ad spaces associated with the line item. This object is available in API version 68.0 and later.

-   **[AdQuoteLineTargetExpression](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotelinetargetexpression.md)**  


    Represents the expression that decides the targeting criteria for an ad quote line. This object is available in API version 62.0 and later.

-   **[AdQuoteLineTargetValue](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotelinetargetvalue.md)**  


    Represents the target values that are part of the targeting criteria of the ad order line. This object is available in API version 63.0 and later.

-   **[AdQuoteLineUnitsSplit](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotelineunitssplit.md)**  


    Represents the split interval of the required units for an ad quote line. This object is available in API version 56.0 and later.

-   **[AdQuoteMediaTypeProperty](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adquotemediatypeproperty.md)**  


    Each row represents the information associated with the media type for an ad quote. This object is available in API version 66.0 and later.

-   **[AdServer](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adserver.md)**  


    Represents the details of an external ad server that serves advertising content on various platforms. This object is available in API version 54.0 and later.

-   **[AdServerAccount](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adserveraccount.md)**  


    Represents a junction between an account and an ad server. This object is available in API version 54.0 and later.

-   **[AdServerAccountContact](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adserveraccountcontact.md)**  


    Represents a junction between an ad server account and a contact. This object is available in API version 64.0 and later.

-   **[AdServerUser](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adserveruser.md)**  


    Represents a junction between a user and an ad server. This object is available in API version 54.0 and later.

-   **[AdSpace](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adspace.md)**  


    Each row represents information about an ad inventory item, such as related product, media type, media channel, applicable ad space, eligible creative size, and eligible targeting value.  This object is available in API version 65.0 and later.

-   **[AdSpaceCapacity](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adspacecapacity.md)**  


    Each row represents information about an ad inventory item's total capacity, and booked, reserved, and pitched allocation count for a specific time period. This object is available in API version 65.0 and later.

-   **[AdSpaceCapacityAllocation](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adspacecapacityallocation.md)**  


    Each row represents the junction between an ad space and the transaction that the ad space is allocated to. The ad space's transaction allocation period and quantity is also available in each row.  This object is available in API version 65.0 and later.

-   **[AdSpaceCreativeSizeType](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adspacecreativesizetype.md)**  


    Represents an ad space creative size type the decides the compatibility of an ad space specification with an ad creative size type. This object is available in API version 54.0 and later.

-   **[AdSpaceGroupMember](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adspacegroupmember.md)**  


    Represents the junction between an ad space specification and an ad space group. This object is available in API version 54.0 and later.

-   **[AdSpaceSpecLocation](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adspacespeclocation.md)**  


    Represents the location associated with the ad space specification. This object is available in API version 68.0 and later.

-   **[AdSpaceSpecProduct](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adspacespecproduct.md)**  


    Represents a junction between an ad space specification and a product. This object is available in API version 63.0 and later.

-   **[AdSpaceSpecification](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adspacespecification.md)**  


    Represents a specific place or a group of places where an ad creative is served. This object is available in API version 54.0 and later.

-   **[AdSpecMediaPrintIssue](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adspecmediaprintissue.md)**  


    Represents a junction between an ad space specification and a media print issue. This object is available in API version 57.0 and later.

-   **[AdTargetCategory](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adtargetcategory.md)**  


    Represents a targeting category that's used to group multiple targeting segments. This object is available in API version 55.0 and later.

-   **[AdTargetCategorySegment](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adtargetcategorysegment.md)**  


    Represents a segment in an ad target category. This object is available in API version 55.0 and later.

-   **[AdTargetSegmentValue](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adtargetsegmentvalue.md)**  


    Represents a targeting value of an ad target category segment. This object is available in API version 62.0 and later.

-   **[AdTargetTemplate](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adtargettemplate.md)**  


    Represents the ad target template that's specific to a media type. This object is available in API version 63.0 and later.

-   **[AdTargetTemplateValue](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-adtargettemplatevalue.md)**  


    Represents a targeting value that's included in an ad target template. This object is available in API version 63.0 and later.

-   **[MediaChannel](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-mediachannel.md)**  


    Represents a media property where advertisements are served. This object is available in API version 54.0 and later.

-   **[MediaContentTitle](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-mediacontenttitle.md)**  


    Represents the details of an event or show that's broadcast on television or radio. This object is available in API version 54.0 and later.

-   **[MediaPrintIssue](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-mediaprintissue.md)**  


    Represents the details of a print media issue with details such as issue name, date, advertising deadline about the publication. This object is available in API version 57.0 and later.

-   **[OpportunityLineItemSchdActual](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-opportunitylineitemschdactual.md)**  


    Represents the information about the different amounts that are recognized across the lifecycle of an opportunity line item. This object is available in API version 64.0 and later.

-   **[RequestForProposal](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-requestforproposal.md)**  


    Represents the proposal requirements that a client submits to service providers. This object is available in API version 67.0 and later.

-   **[RequestForProposalOpp](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-requestforproposalopp.md)**  


    Represents the opportunities generated by the service provider in response to a Request for Proposal from a client. This object is available in API version 67.0 and later.

-   **[RequestForPrpsSummaryVer](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-requestforprpssummaryver.md)**  


    Represents the summary of the proposal requirements, contained within multiple documents, that a client submits to service providers. This object is available in API version 67.0 and later.

-   **[RequestForProposalTeamMbr](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/objects/sforce-api-objects-requestforproposalteammbr.md)**  


    Represents members of the service provider's team who manage request For proposals to generate opportunities and proposals. This object is available in API version 67.0 and later.


