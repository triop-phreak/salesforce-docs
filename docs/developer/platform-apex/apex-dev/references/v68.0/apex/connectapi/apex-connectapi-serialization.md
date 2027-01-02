---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce483f3e016ff758c4edfefb440f414b5a5342d354b6482ced8795c4fa37be1a
title: Serializing and Deserializing ConnectApi Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/connectapi/apex-connectapi-serialization.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connectapi-serialization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 282fa23994d14e71b20b1ab0c376e766679c1e4a20c11151eb7c42537bd979fd
products:
  - Salesforce Platform
---

# Serializing and Deserializing `ConnectApi` Objects

When `ConnectApi` output objects are serialized into JSON, the structure is similar to the JSON returned from Connect REST API. When `ConnectApi` input objects are deserialized from JSON, the format is also similar to Connect REST API.

Connect in Apex supports serialization and deserialization in these Apex contexts.

- `JSON` and `JSONParser` classes—serialize Connect in Apex outputs to JSON and deserialize Connect in Apex inputs from JSON.
- Apex REST with `@RestResource`—serialize Connect in Apex outputs to JSON as return values and deserialize Connect in Apex inputs from JSON as parameters.
- JavaScript Remoting with `@RemoteAction`—serialize Connect in Apex outputs to JSON as return values and deserialize Connect in Apex inputs from JSON as parameters.

Connect in Apex follows these rules for serialization and deserialization.

- Only output objects can be serialized.
- Only top-level input objects can be deserialized.
- Enum values and exceptions cannot be serialized or deserialized.
