---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2808f2809cb1ce5b366cac7bd32ff55e543c573d19dfabcdb205fab0500e915
title: BenefitsEligibilityService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/benefitseligibilityservice/apex-class-publicsectrsltn-benefitseligibilityservice.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-class-publicsectrsltn-benefitseligibilityservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc4628016aef033e2a6e8241f0ced807e1e11e2af154e0c1fe24f0cea8f08a3f
products:
  - Public Sector
---

# BenefitsEligibilityService Class

Evaluates a constituent's eligibility for benefits and calculates benefit amounts. This class implements the Callable interface.

## Namespace

[PublicSectrSltn](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-namespace-publicsectrsltn.md)

## Usage

`BenefitsEligibilityService` implements the `Callable` interface, so you can invoke it generically (for example, from Flow or OmniStudio) without a compile-time reference. It wraps the Integrated Application Connect API.

- Evaluate eligible benefits (default action)

  - : Calls `ConnectApi.IntegratedApplicationConnect.evaluateBenefits`. The response lists each benefit with its `benefitId`, `benefitName`, `benefitDescription`, `eligibilityStatus`, `message`, and `evaluationOutputs` values.

- Calculate benefit amounts (`action` = `calculateBenefitAmounts`)

  - : Calls `ConnectApi.IntegratedApplicationConnect.calculateBenefitAmounts`, which returns each benefit with its `benefitAmount` value.

The `call()` method always returns `null`. Read the result from `output.get('response')`.

- **[BenefitsEligibilityService Methods](#benefitseligibilityservice-methods)**

  Methods for the BenefitsEligibilityService class that evaluate a constituent's benefit eligibility and calculate benefit amounts.

## BenefitsEligibilityService Methods

Methods for the BenefitsEligibilityService class that evaluate a constituent's benefit eligibility and calculate benefit amounts.

The following are methods for `BenefitsEligibilityService`.

- **[call(action, args)](#callaction-args)**

  Runs a benefits eligibility operation and writes the result to the output map. Use the _action_ parameter to either evaluate a constituent's eligible benefits or calculate benefit amounts.

### `call(action, args)`

Runs a benefits eligibility operation and writes the result to the output map. Use the _action_ parameter to either evaluate a constituent's eligible benefits or calculate benefit amounts.

#### Signature

`public Object call(String action, Map<String,Object> args)`


#### Parameters

- _action_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The operation to run. To calculate benefit amounts, set _action_ to `calculateBenefitAmounts`. For any other value, the method evaluates the constituent's eligible benefits.

- _args_

  - : Type: Map\<String,Object>

    A map that contains the `input`, `output`, and `options` entries for the operation. The `input` entry holds the eligibility request data, and the method writes its result to the `response` key of the `output` entry.

#### Return Value

Type: Object

Always returns `null`. The operation result is written to the `response` key of the `output` map that you pass in _args_.
