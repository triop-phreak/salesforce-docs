---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8bbc25bdd58040b801504e9e62fed862c9134fbf526b00857b2eff014ccf0481
title: Response Example
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/explore-tableau/docs/example-response.md
canonical_url: https://help.tableau.com/v0.0/api/explore-tableau/en-us/docs/example-response.html
source_site: help.tableau.com
content_type: documentation
content_hash: f2a6fd8ea84b2f088106e5b6419ce65675644580ded498439f8106689a0e9e23
description: Documentation for the Explore in Tableau API
---
# Response Example

  

A successful request results in a `HTTP 201 CREATED` status, with an HTTP header named `location` that contains the Tableau Cloud web authoring URL.

```
date: Sat, 21 Dec 2024 05:15:16 GMT
location: https://online.tableau.com/vizql/showInstantAnalytics/example-dot-com/12ab34cd-56ef-78ab-90cd-12ef34ab56cd/705318f93ad3029cc4a417778216591e
vary: Accept-Encoding, User-Agent
content-length: 0
```