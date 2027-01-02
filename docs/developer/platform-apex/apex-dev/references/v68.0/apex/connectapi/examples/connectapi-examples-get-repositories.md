---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81d5ce56174fa812b2e321e97abecd2c0a9d6f3f1785c960abd3592d606ff370
title: Get Repositories
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/connectapi/examples/connectapi-examples-get-repositories.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-get-repositories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4680ac1d4f928871fce1ee706c16d827dd0e7e9c6cd84db2cf6509e94c82e025
products:
  - Salesforce Platform
---

# Get Repositories

Call a method to get all repositories.

Call [`getRepositories()`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ContentHub_static_methods.htm#apex_ConnectAPI_ContentHub_getRepositories_1) to get all repositories and get the first SharePoint online repository found.



```apex
final string sharePointOnlineProviderType ='ContentHubSharepointOffice365';
final ConnectApi.ContentHubRepositoryCollection repositoryCollection = ConnectApi.ContentHub.getRepositories();
ConnectApi.ContentHubRepository sharePointOnlineRepository = null;
for(ConnectApi.ContentHubRepository repository : repositoryCollection.repositories){
   if(sharePointOnlineProviderType.equalsIgnoreCase(repository.providerType.type)){
      sharePointOnlineRepository = repository;
      break;
   }
}

```
