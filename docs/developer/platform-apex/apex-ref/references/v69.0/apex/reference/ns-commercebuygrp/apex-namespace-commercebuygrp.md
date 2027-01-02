---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fc201705d2af7db32f6f55792d4b249c26548823c8ecf298c50b61d4c151772
title: CommerceBuyGrp Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercebuygrp/apex-namespace-commercebuygrp.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-commercebuygrp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10e2912f3606177e5756569b2d8e28b561d40fcbab7324338468f13e13ee5781
products:
  - Salesforce Platform
---

# CommerceBuyGrp Namespace

The `CommerceBuyGrp` namespace provides classes and methods for retrieving information about the buyer groups associated with a user.

The following are the classes in the `CommerceBuyGrp` namespace.

-   **[BuyerGroupEvaluationService Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercebuygrp/buyergroupevaluationservice/apex-class-commercebuygrp-buyergroupevaluationservice.md#buyergroupevaluationservice-class)**  


    The `BuyerGroupEvaluationService` class allows you define and execute custom business logic for dynamically assigning users to buyer groups. Unlike out-of-the-box configurations limited to account, market, or data segment-based buyer groups, this service supports extensibility and empowers you to implement tailored buyer group evaluation strategies. It supports both guest and logged-in user scenarios, enabling highly customizable and context-specific buyer group determination.

-   **[BuyerGroupRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercebuygrp/buyergrouprequest/apex-class-commercebuygrp-buyergrouprequest.md#buyergrouprequest-class)**  


    Contains methods to retrieve account and store details used to identify the buyer groups associated with a user.

-   **[BuyerGroupResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercebuygrp/buyergroupresponse/apex-class-commercebuygrp-buyergroupresponse.md#buyergroupresponse-class)**  


    Contains constructors and methods to retrieve the buyer groups associated with a user.


**See Also**  


-   [*Salesforce B2B Commerce and D2C Commerce*: Assign Users to Buyer Groups](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_group_extension.htm)
-   [*B2B Commerce and D2C Commerce Developer Guide*: Available Domain Extensions](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/available-extensions.html)

