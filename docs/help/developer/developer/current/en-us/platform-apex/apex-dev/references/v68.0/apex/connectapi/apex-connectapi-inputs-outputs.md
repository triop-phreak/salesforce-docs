---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58fe3fbe2571e59c5c41a7986c2414e4063c682ca5ad875acd0ea4f73eb2aeb1
title: Using ConnectApi Input and Output Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/connectapi/apex-connectapi-inputs-outputs.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connectapi-inputs-outputs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b61694fccbbe1ef5ad5a51fe9c7a19dfd28d9997008b00a95dada9781fca4dc9
products:
  - Salesforce Platform
---

# Using `ConnectApi` Input and Output Classes

Some classes in the `ConnectApi` namespace contain static methods that access Connect REST API data. The `ConnectApi` namespace also contains input classes to pass as parameters and output classes that calls to the static methods return.

`ConnectApi` methods take either simple or complex types. Simple types are primitive Apex data like integers and strings. Complex types are `ConnectApi` input objects.

The successful execution of a `ConnectApi` method can return an output object from the `ConnectApi` namespace. `ConnectApi` output objects can be made up of other output objects. For example, the [`ConnectApi.ActorWithId`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_actorWithIdOutput.htm) output object contains properties such as `id` and `url`, which contain primitive data types. It also contains a `mySubscription` property, which contains a `ConnectApi.Reference` object.

**note:** All Salesforce IDs in `ConnectApi` output objects are 18 character IDs. Input objects can use 15 character IDs or 18 character IDs.

**See Also**

- [_Apex Reference Guide_: ConnectApi Input Classes](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input.htm)
- [_Apex Reference Guide_: ConnectApi Output Classes](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output.htm)
