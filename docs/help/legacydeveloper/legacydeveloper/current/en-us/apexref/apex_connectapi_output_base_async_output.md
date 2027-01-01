---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 15fdf134f21d4efeaef683eeddd9172daa64f53a91864a2c2469dc733d0cd43c
title: ConnectApi.BaseAsyncOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_base_async_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_async_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb3bc5ba616807d9205b174b33301535dec7400609b0855438194808405bfcf9
description: Base Order Management async output class.
---
# ConnectApi.BaseAsyncOutputRepresentation

Base Order Management async output class.

This class is abstract.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_output.htm "Base Order Management output class.").

Superclass of:

- [ConnectApi.AsyncOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_async_output.htm "Output representation of the async operation.")
- [ConnectApi.EnsureFundsAsyncOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ensure_funds_async_output.htm "ID of the asynchronous background operation. This output only includes the operation ID, regardless of whether a call is made to an external payment gateway. It doesn’t include any errors from the operation.")
- [ConnectApi.EnsureRefundsAsyncOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ensure_refunds_async_output.htm "ID of the asynchronous background operation. This output only includes the operation ID, regardless of whether a call is made to an external payment gateway. It doesn’t include any errors from the operation.")

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| background​OperationId | String | ID of the background operation. | 48.0 |