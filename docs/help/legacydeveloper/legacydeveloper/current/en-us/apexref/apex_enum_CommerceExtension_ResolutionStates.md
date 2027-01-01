---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b0249244dce6ebd7904eb35326ddcd746e79fde660f4b02e38cfb67ec4bebe01
title: ResolutionStates Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_CommerceExtension_ResolutionStates.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_CommerceExtension_ResolutionStates.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c66d08bbcf2a4630e4101f148a463d1b9de35d01ba2f1fe3de0d7bec5a6f1228
description: Potential resolution states for a resolution strategy.
---
# ResolutionStates Enum

Potential resolution states for a resolution strategy.

## Enum Values

The following are the values of the CommerceExtension.ResolutionStates enum.

| Value | Description |
| --- | --- |
| EXECUTE\_DEFAULT | Run the default domain logic (without running extension provider logic). |
| EXECUTE\_REGISTERED | Run the extension provider logic provided by the Apex class registered for the endpoint provider name. |
| OFF | Don’t run any domain logic (default logic or logic provided by an extension provider). |