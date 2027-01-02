---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b7b2c9f51de706e9aa5c4a55973aee32ec535e84af79aea7eacf10101fa3d36
title: validateUserPermissions(insValidateUserPermissionsInputRepresentation)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-validateuserpermissions-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancedesignadvisorfamily-validateuserpermissions-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e655b131cee84f52ee52f2abb323adecc1822962e4a668a81affa46226e84e2
products:
  - Insurance
---

# validateUserPermissions(insValidateUserPermissionsInputRepresentation)

Validate whether a user has the necessary org-level and user-level permissions to perform an insurance operation, such as creating a quote or policy, and return troubleshooting guidance when the user isn’t authorized.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsValidateUserPermissionsRepresentation validateUserPermissions(ConnectApi.InsValidateUserPermissionsInputRepresentation insValidateUserPermissionsInputRepresentation)`


## Parameters

- _insValidateUserPermissionsInputRepresentation_

  - : Type: [`ConnectApi.InsValidate​User​Permissions​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-ins-validate-user-permissions.md)

    Required. Input representation of the insurance operation to validate and, optionally, the user ID to check.

## Return Value

Type: [`ConnectApi.InsValidate​User​Permissions​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-ins-validate-user-permissions.md)

## Usage

Use this method at design time to confirm that a user can perform a given insurance operation before guiding them through a setup flow. Provide a `targetOperation` value such as `executeQuote`, `browseCatalog`, or `createPolicy`. Optionally set `userId`. If `userId` isn't specified, the method validates permission for the current running user.

The method resolves org-level and user-level access checks for the operation. When the user is permitted, `isValid` is `true`. When a check fails, `isValid` is `false` and `instructions` includes the missing permission set or lists supported operation identifiers. Examples include:

- Unsupported or blank `targetOperation` — returns invalid with the list of supported values.
- Missing policy admin access for quote or policy operations — for example, assign `DigitalInsurancePolicyAdminUser`.
- Missing product admin access for catalog, rating, surcharge, underwriting rule, or clause operations — for example, assign `DigitalInsuranceProductAdmin` or `DigitalInsuranceRunTimeProductAdmin`.

## Example

This sample validates user permissions from Apex.



```apex
ConnectApi.InsValidateUserPermissionsInputRepresentation input =
    new ConnectApi.InsValidateUserPermissionsInputRepresentation();
input.targetOperation = 'createQuote'; // required
input.userId          = '005xx000001X7roAAC';                   // optional; defaults to running user

ConnectApi.InsValidateUserPermissionsRepresentation result =
    ConnectApi.InsuranceDesignAdvisorFamily.validateUserPermissions(input);

System.debug('isValid=' + result.isValid);
System.debug('instructions=' + result.instructions);
```
