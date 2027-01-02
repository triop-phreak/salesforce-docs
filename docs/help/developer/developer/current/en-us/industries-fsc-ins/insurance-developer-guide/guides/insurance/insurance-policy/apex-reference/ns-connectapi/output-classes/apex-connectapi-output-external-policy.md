---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 368d53ad488e71734c090d2184b0f716028b1e7f6175aa3a2ffb6ee78ed996d0
title: ConnectApi.ExternalPolicyRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-external-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-external-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95ae48d24c3b5e3c2209b452b237620f91a940c881af174e47b5ea35798e8704
products:
  - Insurance
---

# ConnectApi.ExternalPolicyRepresentation

Output representation of imported external policy details.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`assetCount`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Count of asset records created.|68.0|
|`attributesCreated`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Count of attribute records created.|68.0|
|`correlationId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Unique identifier attached to the request to track it across systems.|68.0|
|`coverageCount`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Count of coverage records created.|68.0|
|`effectiveCancellationDate`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Date when the policy cancellation is effective.|68.0|
|`error`|[`ConnectApi.Error​Output​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-output.md)|Structured error details returned when the operation fails.|68.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)>|List of errors that occurred during the processing of the API request.|68.0|
|`externalPolicyId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the policy in the external PAS.|68.0|
|`impactedPolicyVersions`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)>|List of IDs of the policy versions that were canceled by the request.|68.0|
|`importTimestamp`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Date and time when the insurance policy was created by importing details from the external Policy Administration System (PAS).|68.0|
|`isSuccess`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether the operation is successful (`true`) or not (`false`).|68.0|
|`memberAssetCount`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Count of member asset records created.|68.0|
|`participantCount`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Count of participant records created.|68.0|
|`policyId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the created insurance policy.|68.0|
|`policyNumber`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Number of the policy from the external PAS.|68.0|
|`sourceSystem`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Identifier of the external PAS that's the source of this policy.|68.0|

