---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4533f194fddece33b657aacf0e845a1ae4b7180acb34a9f576d9e2ba72dcc1f4
title: SDK for Enterprise Sales Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-sdk-for-enterprise-sales-management-65685.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-sdk-for-enterprise-sales-management-65685.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70431388c2e561d8ad09207400a06945c54ae9c03891dfec25d8a8305dbcbdd7
products:
  - Industry Solutions
---

# SDK for Enterprise Sales Management

The Enterprise Sales Management Software Development Toolkit (SDK) is a JavaScript library that abstracts and simplifies the use of Enterprise Sales Management, Cart-Based, and Digital Commerce APIs.

The SDK improves usability and reduces the effort to develop compelling user interfaces by hiding complex API semantics inside the SDK interface. In some cases, the SDK invokes more than one API call (as required by some APIs) to complete a request. The SDK ensures that errors are detected before API calls are made so that data structure rules are followed. The SDK consolidates common application and business front-end logic that is used by Enterprise Sales Management Lightning Web Components.

**tip:** Salesforce recommends that you do not call the Enterprise Sales Management APIs directly and instead use the Enterprise Sales Management SDK. Enterprise Sales Management API documentation is available for your reference so that you can understand the data that is included in various calls.

The SDK supports Node.js module delivery. Each module has its own context, cannot interfere with other modules, or interfere with global scope.

## Enterprise Sales Management UI Components

The UI Components diagram shows the relationship of the SDK to the UI components, APIs, and Integration Procedures.

![Diagram of user interface components, SDK application logic, APIs, and Salesforce](https://developer.salesforce.com/media/esm-developer-guide/b2b__sdk__lwc__architecture__diagram.png "UI Components")

## ViewObject Model

The ViewObject model translates the JSON response from APIs for use with Enterprise Sales Management Lightning Web Components. It describes how the SDK will retrieve data from the API, translate it, and then update data for viewing in the UI. It helps to render the UI by using variables that represent ViewObjects for use in HTML templates.

![ViewObject ERD Diagram](https://developer.salesforce.com/media/esm-developer-guide/b2b_sdk_viewobject_model.png " Enterprise Sales Management ViewObject Model")

## Related Information

-   [Class B2BExpress](https://sfdo-docs.s3.us-west-2.amazonaws.com/VlocityDevDoc/sdk/classes/_b2bexpress_b2bexpress_sdk_.b2bexpress.html)

