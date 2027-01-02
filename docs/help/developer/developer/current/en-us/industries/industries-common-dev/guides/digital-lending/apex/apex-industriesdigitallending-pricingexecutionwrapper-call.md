---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35751045f49573d3bc2765d92659bc447aa48e560b585a8748fa8386ef26d6e3
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/apex/apex-industriesdigitallending-pricingexecutionwrapper-call.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-industriesdigitallending-pricingexecutionwrapper-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fee451d4427632b402c588e9ea6abdb38c15d6ab6c8260004e6968b86b65c6be
products:
  - Industry Solutions
---

# `call(action, args)`

This method calls one of the available `PricingExecutionWrapper` class actions and passes arguments to the action.

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Action to call. Valid values are:

    - `executePricingWithDynamicProposals`— Accepts `contextDefinitionName`, `contextMappingName`, `CreditScore`, `InterestRateType`, `Stage`, `pricingProcedureName`, `Amount`, `ApplicationFormProductId`, and `Term` fields to execute pricing and create dynamic proposals.

- _args_

  - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string), Object>

    First three keys must be input, output, and options. The required keys under input depend on the method the action invokes. All actions require input, output, and options arguments, but these can be empty if the action doesn’t use them.

    - `executePricingWithDynamicProposals`

      - `contextDefinitionName`—Developer defined context definition that’s used for pricing.
      - `contextMappingName`—Name of the context mapping that’s used for pricing.
      - `CreditScore`— Credit score of the applicant.
      - `InterestRateType`—Type of interest rate such as fixed or variable.
      - `Stage`—Current stage of the offer.
      - `pricingProcedureName`—Name of the pricing procedure.
      - `Amount`— Loan amount of the offer.
      - `ApplicationFormProductId`—Unique identifier of the application form product.
      - `Term`—Loan term of the offer.

## Return Value

Type: Map\<String, Object>

Returns values of the corresponding action as described in the Parameters section above.

## Usage

To use this method in an Integration Procedure, specify the class in the`Remote Class` property, the action in the `Remote Method` property, and the arguments in the `Additional Input` property.
