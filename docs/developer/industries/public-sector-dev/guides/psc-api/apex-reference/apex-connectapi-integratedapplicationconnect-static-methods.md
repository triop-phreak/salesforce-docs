---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc1dc506e0837efa31570f1a499a0b08203afa8d4f44f07dde5fcca43609b9de
title: IntegratedApplicationConnect Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/apex-connectapi-integratedapplicationconnect-static-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-connectapi-integratedapplicationconnect-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0dda4d1a9c6f30c035379d01f3cf6c066c8e11a9e1110123399049c21167a12
products:
  - Public Sector
---

# IntegratedApplicationConnect Class

Manage integrated application data, calculate benefit amounts, and evaluate eligible benefits.

## Namespace

`ConnectApi`

## IntegratedApplicationConnect Methods

These methods are for `IntegratedApplicationConnect`. All methods are static.

- **[calculateBenefitAmounts(integratedApplicationBenefitAmountsInputRepresentation)](#calculatebenefitamountsintegratedapplicationbenefitamountsinputrepresentation)**

  Calculates and returns the benefit amounts for the selected benefits, computed by the eligibility expression set.

- **[evaluateBenefits(integratedApplicationBenefitsInputRepresentation)](#evaluatebenefitsintegratedapplicationbenefitsinputrepresentation)**

  Returns all active benefits in the org, along with their eligibility statuses, evaluated against the provided profile information.

- **[manageApplicationData(integratedApplicationDataInputRepresentation)](#manageapplicationdataintegratedapplicationdatainputrepresentation)**

  Manages a benefits application data tree as a nested structure, without requiring knowledge of the underlying Salesforce objects.

### `calculateBenefitAmounts(integratedApplicationBenefitAmountsInputRepresentation)`

Calculates and returns the benefit amounts for the selected benefits, computed by the eligibility expression set.

#### API Version

68.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.IntegratedApplicationBenefitAmountsOutputRepresentation calculateBenefitAmounts(ConnectApi.IntegratedApplicationBenefitAmountsInputRepresentation integratedApplicationBenefitAmountsInputRepresentation)`


#### Parameters

- _integratedApplicationBenefitAmountsInputRepresentation_

  - : Type: `ConnectApi.IntegratedApplicationBenefitAmountsInputRepresentation`

#### Return Value

Type: `ConnectApi.IntegratedApplicationBenefitAmountsOutputRepresentation`

#### Usage

#### Example

### `evaluateBenefits(integratedApplicationBenefitsInputRepresentation)`

Returns all active benefits in the org, along with their eligibility statuses, evaluated against the provided profile information.

#### API Version

68.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.IntegratedApplicationBenefitsOutputRepresentation evaluateBenefits(ConnectApi.IntegratedApplicationBenefitsInputRepresentation integratedApplicationBenefitsInputRepresentation)`


#### Parameters

- _integratedApplicationBenefitsInputRepresentation_

  - : Type: `ConnectApi.IntegratedApplicationBenefitsInputRepresentation`

    The input parameters for the benefits eligibility evaluation, including the context information and the ID of the source record that invoked the API.

#### Return Value

Type: `ConnectApi.IntegratedApplicationBenefitsOutputRepresentation`

#### Usage

#### Example

### `manageApplicationData(integratedApplicationDataInputRepresentation)`

Manages a benefits application data tree as a nested structure, without requiring knowledge of the underlying Salesforce objects.

#### API Version

68.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.IntegratedApplicationDataOutputRepresentation manageApplicationData(ConnectApi.IntegratedApplicationDataInputRepresentation integratedApplicationDataInputRepresentation)`


#### Parameters

- _integratedApplicationDataInputRepresentation_

  - : Type: `ConnectApi.IntegratedApplicationDataInputRepresentation`

    The input parameters for the operation, including the application data tree, the context information, and the optional hydration record ID and idempotency key.

#### Return Value

Type: `ConnectApi.IntegratedApplicationDataOutputRepresentation`

#### Usage

#### Example
