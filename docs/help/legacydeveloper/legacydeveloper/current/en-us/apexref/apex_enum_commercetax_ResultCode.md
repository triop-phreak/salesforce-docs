---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3a29ca6868969b9838a2975d51c9d107044065d3e0f1be6b570aee27c1787534
title: ResultCode Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_commercetax_ResultCode.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_commercetax_ResultCode.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f3778e4512e15af29bbb273a04d1f06822f9432c32cab82ee829fbab7a33f44
description: Code that represents the results of a tax request made to the tax engine.
---
# ResultCode Enum

Code that represents the results of a tax request made to the tax engine.

## Usage

Used by the [ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_ErrorResponse.htm#apex_class_commercetax_ErrorResponse "Use to respond with an error after receiving errors from the PaymentGatewayAdapter methods of the CommercePayments namespace, such as request-forbidden responses, custom validation errors, or expired API tokens.") class method.

## Enum Values

The commercetax.ResultCode enum includes these values.

| Value | Description |
| --- | --- |
| TaxEngineError | Represents an error that occurred during the tax request process. |
| ReferenceDocumentCodeMissing | Specifies if the document mentioned as a referenceDocumentCode value isn't available in the tax engine. |