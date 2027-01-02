---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd7ddb813d8a2f2f3565fa4bd1efe68da024ba4d72caa712da837ac2dae3fe37
title: Iterating Collections
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/datatypes/langcon-apex-collections-iterating.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-iterating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15da9900d2a0c6dc0c5f904494fc6220f908bbf5b60b999fb3406380b7b34602
products:
  - Salesforce Platform
---

# Iterating Collections

Collections can consist of lists, sets, or maps. Modifying a collection's elements while iterating through that collection is not supported and causes an error. Do not directly add or remove elements while iterating through the collection that includes them.

## Adding Elements During Iteration

To add elements while iterating a list, set or map, keep the new elements in a temporary list, set, or map and add them to the original after you finish iterating the collection.

## Removing Elements During Iteration

To remove elements while iterating a list, create a new list, then copy the elements you wish to keep. Alternatively, add the elements you wish to remove to a temporary list and remove them after you finish iterating the collection.

**note:** The `List.remove` method performs linearly. Using it to remove elements has time and resource implications.

To remove elements while iterating a map or set, keep the keys you wish to remove in a temporary list, then remove them after you finish iterating the collection.
