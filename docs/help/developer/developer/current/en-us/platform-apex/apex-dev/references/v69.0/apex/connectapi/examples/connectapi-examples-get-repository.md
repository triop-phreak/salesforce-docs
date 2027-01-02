---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11cc9bf56c58720ebea8a6ac204c8ffbc987b03e8431461a2db5a481f9a24af1
title: Get a Repository
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/examples/connectapi-examples-get-repository.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-get-repository.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b44af17e292213d76e13cf7b3d8eff97ad0dd37087717b7fc372defdfa9468b
products:
  - Salesforce Platform
---

# Get a Repository

Call a method to get a repository.

Call [`getRepository(repositoryId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ContentHub_static_methods.htm#apex_ConnectAPI_ContentHub_getRepository_1) to get a repository.



```apex
final string repositoryId = '0XCxx0000000123GAA';
final ConnectApi.ContentHubRepository repository = ConnectApi.ContentHub.getRepository(repositoryId);
```
