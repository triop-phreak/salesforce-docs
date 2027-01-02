---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea5588c9659abb1719a8f164faba0e54261d7ef8fb0cf3a7431f3a02eab1a771
title: Custom Gateway Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-gateway-custom.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-gateway-custom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c420cad8555b5b2d6054a9d1aa4b8866b3fbc5414e835007cc095553046eccd6
products:
  - Salesforce Billing
---

# Custom Gateway Classes

Salesforce Billing provides three classes that users can customize to integrate with their chosen payment gateway.

-   **[YourGatewayAPI](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-yourgatewayapi.md)**  


    YourGatewayAPI is a base class that connects the Salesforce Billing package to your payment gateway package. All user gateway API classes will be different based on your needs. However, we've provided a template that you can use to help create your own.

-   **[YourGatewayName](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-yourgatewayname-sample.md)**  


    YourGateWayName is a base class. All user gateway API classes will be different based on your needs. However, we've provided a template that you can use to help create your own.

-   **[YourGatewayNameUtils](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-yourgatewayname-utils-sample.md)**  


    YourGatewayNameUtils is a singleton utility class that interacts with an external payment gateway. All user gateway API classes will be different based on your needs. However, we've provided a template that you can use to help create your own.

-   **[YourHttpService](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-yourhttpservice-sample.md)**  


    YourHttpService is an example of common HTTP utilities that might be required while building a partner package. All user gateway API classes will be different based on your needs. However, we've provided a template that you can use to help create your own.


