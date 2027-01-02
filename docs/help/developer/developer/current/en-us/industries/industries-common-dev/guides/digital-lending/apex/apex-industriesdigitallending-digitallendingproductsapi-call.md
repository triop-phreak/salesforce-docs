---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d489287cb96a7bffe059963481875bd542b72f4f9b98434fd5158fd3b946b527
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/apex/apex-industriesdigitallending-digitallendingproductsapi-call.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-industriesdigitallending-digitallendingproductsapi-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f11af3e5b29584fc2607c760fe10bc6ea1d89aab452807c1a463e8480a4f1d6e
products:
  - Industry Solutions
---

# `call(action, args)`

This method calls one of the available `DigitalLendingProductsApi` actions and passes arguments to the action.

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Action to call. Valid values are:

    - `getProductListV60`— Retrieves a list of available products.
    - `getProductDetailsV60`— Accepts `productId` parameter and retrieves the product details.

- _args_

  - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string), Object>

    First three keys must be input, output, and options. The required keys under input depend on the method the action invokes. All actions require input, output, and options arguments, but these can be empty if the action doesn’t use them.

    - `getProductDetailsV60`

      - `productId`— The `productId` argument of the action that’s called.

## Return Value

Type: Map\<String, Object>

Returns values of the corresponding action as described in the Parameters section above.

## Usage

To use this method in an Integration Procedure, specify the class in the `Remote Class` property, the action in the` Remote Method` property, and the arguments in the `Additional Input` property.
