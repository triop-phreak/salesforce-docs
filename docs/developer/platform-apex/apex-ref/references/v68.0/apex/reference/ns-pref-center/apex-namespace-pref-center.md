---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e65bf8cecf22c5dadb9e31d3b807184a6ab2b1499f26f4920839c3512dc5bc1
title: Pref_center Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-pref-center/apex-namespace-pref-center.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-pref-center.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cce1f8ccbb17121a891ba9cd12558c5ac96d9686270274600706098c4152cdc3
products:
  - Salesforce Platform
---

# Pref_center Namespace

The Pref_center namespace provides an interface, classes, and methods to create and retrieve data in forms in Preference Manager. Preference Manager, previously called Preference Center, is a feature within the Privacy Center app.

The following are the classes in the `Pref_center` namespace.

-   **[LoadFormData Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/loadformdata/apex-class-pref-center-loadformdata.md#loadformdata-class)**  


    Retrieve records related to the tokenized record id, and populate the values of a preference form.

-   **[LoadParameters Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/loadparameters/apex-class-pref-center-loadparameters.md#loadparameters-class)**  


    Contains methods to retrieve record Id information for parameters passed into the load-form handler.

-   **[PreferenceCenterApexHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/preferencecenterapexhandler/apex-interface-pref-center-preferencecenterapexhandler.md#preferencecenterapexhandler-interface)**  


    Pass data between your organization and a form in Preference Manager.

-   **[SubmitFormData Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/submitformdata/apex-class-pref-center-submitformdata.md#submitformdata-class)**  


    Contains methods to retrieve information on buttons and options selected in a preference form.

-   **[SubmitParameters Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/submitparameters/apex-class-pref-center-submitparameters.md#submitparameters-class)**  


    Retrieve record ID information to use with your submit-form handler.

-   **[TokenType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/tokentype/apex-enum-pref-center-tokentype.md)**  


    Defines the types of values supported by the [TokenUtility](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/tokenutility/apex-class-pref-center-tokenutility.md) methods.

-   **[TokenUtility Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/tokenutility/apex-class-pref-center-tokenutility.md#tokenutility-class)**  


    Generate authentication tokens to access preference forms.

-   **[ValidationResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/validationresult/apex-class-pref-center-validationresult.md#validationresult-class)**  


    This class is reserved for future use with Preference Manager.


