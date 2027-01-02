---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 800cdd582a5647ad97c62a452dc5410f6556eb3c68d338e09961e8b868440ab3
title: lookupErrorCode(insLookupErrorCodeInputRepresentation)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-lookuperrorcode-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancedesignadvisorfamily-lookuperrorcode-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 293031d89077079b94f12973d25df37c0c5d646670a846d1286ae1bca81fd713
products:
  - Insurance
---

# lookupErrorCode(insLookupErrorCodeInputRepresentation)

Look up an insurance error code to retrieve its human-readable description, root cause, and step-by-step resolution instructions when a product model validation error is encountered during setup.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsLookupErrorCodeRepresentation lookupErrorCode(ConnectApi.InsLookupErrorCodeInputRepresentation insLookupErrorCodeInputRepresentation)`


## Parameters

- _insLookupErrorCodeInputRepresentation_

  - : Type: [`ConnectApi.InsLookup​Error​Code​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-ins-lookup-error-code.md)

    Required. Input that specifies the insurance error code string to look up.

## Return Value

Type: [`ConnectApi.InsLookup​Error​Code​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-ins-lookup-error-code.md)

## Usage

Use this method at design time to resolve an insurance error code such as `SF-INS-DSAV-00001`. Provide the error code string. The method matches it against registered insurance error codes and returns the description, optional cause, and resolution instructions.

When the error code is known, the response includes the registered description and, when available, localized resolution instructions. When the error code isn’t registered, the method still returns a result with an informative “not found” description and format guidance in `instructions`.

When required input is missing, `errors` can include request-level failures such as:

- `SF-INS-DSAV-00040` — the error code wasn’t specified. Provide a valid insurance error code.

## Example

This sample looks up an insurance error code from Apex.



```apex
ConnectApi.InsLookupErrorCodeInputRepresentation input =
    new ConnectApi.InsLookupErrorCodeInputRepresentation();
input.errorCode = 'SF-INS-DSAV-00029';

ConnectApi.InsLookupErrorCodeRepresentation result =
    ConnectApi.InsuranceDesignAdvisorFamily.lookupErrorCode(input);

System.debug('errorCode=' + result.errorCode);
System.debug('errorDescription=' + result.errorDescription);
System.debug('errorCause=' + result.errorCause);
System.debug('instructions=' + result.instructions);
System.debug('errors=' + result.errors);
```
