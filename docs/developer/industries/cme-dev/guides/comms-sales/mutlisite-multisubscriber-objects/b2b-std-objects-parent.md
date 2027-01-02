---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aa384d646b28439e4a9a5c32ca79f819f64e4bc17fcd15c0ba5220af0342a55
title: Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/mutlisite-multisubscriber-objects/b2b-std-objects-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/b2b-std-objects-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f7cbe27dc5d8edc3316392888c5f7da4c3c3e52907f92e2a0f0cc59b4b4461b
products:
  - Industry Solutions
---

# Standard Objects

This section provides a list of standard objects and their standard fields.

-   **[AccountBillingAccount](https://developer.salesforce.com/docs/industries/cme-dev/common-objects/sforce-api-objects-accountbillingaccount.md)**  


    Represents a junction between Account objects and Billing Account objects. This object is available in API version 67.0 and later.

-   **[BillingAccount](https://developer.salesforce.com/docs/industries/cme-dev/common-objects/sforce-api-objects-billingaccount.md)**  


    Represents the customer's billing controls in the backend system. Used to set up and maintain details such as bill frequency, bill format, and autopay details. This object is available in API version 67.0 and later.

-   **[BillingAccountContact](https://developer.salesforce.com/docs/industries/cme-dev/common-objects/sforce-api-objects-billingaccountcontact.md)**  


    Represents a junction between Billing Account objects and Contact objects.  This object is available in API version 67.0 and later.

-   **[CartItemAttribute](https://developer.salesforce.com/docs/industries/cme-dev/consumer-sales-objects/standard-objects/sforce-api-objects-cartitemattribute.md)**  


    Each row represents an item within a virtual object, which stores the attributes that can be associated with a cart item. This object is available in API version 66.0 and later.

-   **[CartItemRelationship](https://developer.salesforce.com/docs/industries/cme-dev/consumer-sales-objects/standard-objects/sforce-api-objects-cartitemrelationship.md)**  


    Each row represents a relationship between cart items. This object is available in API version 66.0 and later.

-   **[OrderItemRecipient](https://developer.salesforce.com/docs/industries/cme-dev/guide/standard-objects/sforce-api-objects-orderitemrecipient.md)**  


    Represents a site, employee, or other entity for which services are being ordered. This includes essential details such as the recipient's name, contact information, and the specific site or location where the services will be provided. This object is available in API version 62.0 and later.

-   **[ProductRelationshipRule](https://developer.salesforce.com/docs/industries/cme-dev/guide/standard-objects/sforce-api-objects-productrelationshiprule.md)**  


    Each row represents a relationship rule between products or product classifications. This object is available in API version 68.0 and later.

-   **[QuoteLineItemRecipient](https://developer.salesforce.com/docs/industries/cme-dev/guide/standard-objects/sforce-api-objects-quotelineitemrecipient.md)**  


    Represents a site, employee, or other entity for which services are being quoted. This could include details such as the recipient's name, contact information, associated site or location, and any specific requirements or preferences for the quoted services. This object is available in API version 62.0 and later.

-   **[QuoteRecipientGroup](https://developer.salesforce.com/docs/industries/cme-dev/guide/standard-objects/sforce-api-objects-quoterecipientgroup.md)**  


    Represents a recipient group for which offers or products with the same configuration are being added. This also includes reusing these groups to add or remove recipients. This object is available in API version 64.0 and later.

-   **[QuoteRecipientGroupMember](https://developer.salesforce.com/docs/industries/cme-dev/guide/standard-objects/sforce-api-objects-quoterecipientgroupmember.md)**  


    Represents a junction between a quote line item recipient and a quote recipient group. This object is available in API version 64.0 and later.


