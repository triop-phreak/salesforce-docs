---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 43f9bb7f54c24a316baa0dadf62ec48e79df3fdf62c9cf98e27bafbb1e102532
title: Get a Repository
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/connectapi_examples_get_repository.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/connectapi_examples_get_repository.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 022c3a749a3db35d111d54ec5fc882bdfeb3981b21ebb10fb2ae5b120501c4f4
description: Call a method to get a repository.
---
# Get a Repository

Call a method to get a repository.

Call [getRepository(repositoryId)](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_ConnectAPI_ContentHub_static_methods.htm#apex_ConnectAPI_ContentHub_getRepository_1) to get a repository.

final string repositoryId = '0XCxx0000000123GAA';
final ConnectApi.ContentHubRepository repository = ConnectApi.ContentHub.getRepository(repositoryId);