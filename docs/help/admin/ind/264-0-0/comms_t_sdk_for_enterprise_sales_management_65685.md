---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc24beb1d225e5a3888b0837aa98a37551cdc198e33e09416a6c72e7f2dee6bf
title: SDK for Enterprise Sales Management (Managed Services)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_sdk_for_enterprise_sales_management_65685.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_sdk_for_enterprise_sales_management_65685.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 108192ae91c78d6b1a8f325902cdfda2c4cfefe2c9ff95a76449d3fa09a311a3
description: The Enterprise Sales Management Software Development Toolkit (SDK) is a JavaScript library that abstracts and simplifies the use of Enterprise Sales Management, Cart-Based, and Digital Commerce APIs.
products:
  - Communications
release: "264"
---
# SDK for Enterprise Sales Management (Managed Services)

The Enterprise Sales Management Software Development Toolkit (SDK) is a JavaScript library that abstracts and simplifies the use of Enterprise Sales Management, Cart-Based, and Digital Commerce APIs.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

The SDK improves usability and reduces the effort to develop compelling user interfaces by hiding complex API semantics inside the SDK interface. In some cases, the SDK invokes more than one API call (as required by some APIs) to complete a request. The SDK ensures that errors are detected before API calls are made so that data structure rules are followed. The SDK consolidates common application and business front-end logic that is used by Enterprise Sales Management Lightning Web Components.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_tip.png)

Tip

Salesforce recommends that you do not call the Enterprise Sales Management APIs directly and instead use the Enterprise Sales Management SDK. Enterprise Sales Management API documentation is available for your reference so that you can understand the data that is included in various calls.

The SDK supports Node.js module delivery. Each module has its own context, cannot interfere with other modules, or interfere with global scope.

## Enterprise Sales Management UI Components

The UI Components diagram shows the relationship of the SDK to the UI components, APIs, and Integration Procedures.

**UI Components**

![Diagram of user interface components, SDK application logic, APIs, and Salesforce](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/b2b__sdk__lwc__architecture__diagram.png)

## ViewObject Model

The ViewObject model translates the JSON response from APIs for use with Enterprise Sales Management Lightning Web Components. It describes how the SDK will retrieve data from the API, translate it, and then update data for viewing in the UI. It helps to render the UI by using variables that represent ViewObjects for use in HTML templates.

**Enterprise Sales Management ViewObject Model**

![ViewObject ERD Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/b2b_sdk_viewobject_model.png)

## Related Information

- [Class B2BExpress](https://sfdo-docs.s3.us-west-2.amazonaws.com/vlocitydevdoc/sdk/classes/_b2bexpress_b2bexpress_sdk_.b2bexpress.html)