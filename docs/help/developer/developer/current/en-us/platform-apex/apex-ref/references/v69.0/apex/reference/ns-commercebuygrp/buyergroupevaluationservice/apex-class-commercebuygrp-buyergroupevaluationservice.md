---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1fcfe8910b1e3d32b1a273c50d520e02ef654207168be1b9b4b1e6b28a84574
title: BuyerGroupEvaluationService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercebuygrp/buyergroupevaluationservice/apex-class-commercebuygrp-buyergroupevaluationservice.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercebuygrp-buyergroupevaluationservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d300c5e725eeaee9165c9c264399d207326f15ddca0813124f9b66e0a99b78d7
products:
  - Salesforce Platform
---

# BuyerGroupEvaluationService Class

The `BuyerGroupEvaluationService` class allows you define and execute custom business logic for dynamically assigning users to buyer groups. Unlike out-of-the-box configurations limited to account, market, or data segment-based buyer groups, this service supports extensibility and empowers you to implement tailored buyer group evaluation strategies. It supports both guest and logged-in user scenarios, enabling highly customizable and context-specific buyer group determination.

## Namespace

[CommerceBuyGrp](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercebuygrp.md)

## Consideration

When implementing the `BuyerGroupEvaluationService`, remember these key points:

-   The number of buyer groups that can be assigned to a user is determined by the limit set in your Salesforce org. See [Shopper Buyer Groups and Accounts Data Limits Groups](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-shopper-buyer-groups-accounts-limits.html).
-   Supported for B2B stores and D2C stores with custom checkout enabled. It isn't available for stores using managed checkout. See [Configure Custom Checkout for a B2B or D2C Store](https://help.salesforce.com/s/articleView?id=commerce.comm_custom_checkout.htm).
-   Buyer group assignments may not take effect immediately if caching is enabled. To make sure the buyer group extensibility service functions properly and to avoid caching-related issues, disable both the Salesforce Content Delivery Network (CDN) and Salesforce Edge Network.

    Test these changes in your sandbox org before applying them in production. Go to **My Domain Settings** and disable both options for enhanced domains.

    See [Considerations for the Salesforce CDN](https://help.salesforce.com/s/articleView?id=platform.community_builder_cdn_considerations.htm) and [Considerations for Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_considerations.htm).


## Usage

Use the `BuyerGroupEvaluationService` to implement custom logic for assigning users to buyer groups. By integrating your logic with this service, you can evaluate and assign buyer groups in real time based on criteria specific to your organization.

-   Define Custom Logic—Create your own business rules to evaluate and assign users to appropriate Buyer Groups.
-   Integration with the Service—Integrate your custom logic into the `BuyerGroupEvaluationService` to dynamically determine buyer group membership at runtime.
-   Test and Validate—Test your implementation to ensure it behaves as expected and doesn’t introduce errors or inconsistencies in group assignments.

## Example

For an example implementation of the `CommerceBuyGrp.BuyerGroupEvaluationService` class, see [Commerce Extensibility](https://github.com/forcedotcom/commerce-extensibility/blob/main/commerce/domain/buyergroup/service/classes/BuyerGroupEvaluationServiceSample.cls).





-   **[BuyerGroupEvaluationService Methods](#buyergroupevaluationservice-methods)**  


## BuyerGroupEvaluationService Methods

The following are methods for `BuyerGroupEvaluationService`.

-   **[getBuyerGroupIds(request)](#getbuyergroupidsrequest)**  


    Retrieves a list of evaluated buyer group IDs assigned to a user based on custom or predefined business logic.


### `getBuyerGroupIds(request)`

Retrieves a list of evaluated buyer group IDs assigned to a user based on custom or predefined business logic.

#### Signature

`public CommerceBuyGrp.BuyerGroupResponse getBuyerGroupIds(CommerceBuyGrp.BuyerGroupRequest request)`



#### Parameters

-   **_request_**:

    Type: [CommerceBuyGrp.BuyerGroupRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/buyergrouprequest/apex-class-commercebuygrp-buyergrouprequest.md#buyergrouprequest-class)


#### Return Value

Type: CommerceBuyGrp.BuyerGroupResponse[CommerceBuyGrp.BuyerGroupResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/buyergroupresponse/apex-class-commercebuygrp-buyergroupresponse.md#buyergroupresponse-class)

