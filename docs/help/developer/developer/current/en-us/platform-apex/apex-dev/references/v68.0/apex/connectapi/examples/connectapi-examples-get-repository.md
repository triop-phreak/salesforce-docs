---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dce1a76bb2c2f5a3be6e9960c702b3e480f86d1386f34e5143cd37161b5b583
title: Get a Repository
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/connectapi/examples/connectapi-examples-get-repository.md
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
