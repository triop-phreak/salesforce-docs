---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fb3e26700d050b2ea582d52b65a70af769cc69eb0821ad7a6d13f49a9361d5a
title: Salesforce Knowledge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/knowledge/apex-forcecom-knowledge.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-forcecom-knowledge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53896ff8d70d6a8daf634a1fb478374599b318490bc8cc3582de9f316663f43d
products:
  - Salesforce Platform
---

# Salesforce Knowledge

Salesforce Knowledge is a knowledge base where users can easily create and manage content, known as articles, and quickly find and view the articles they need.

Use Apex to access these Salesforce Knowledge features:

- **[Knowledge Management](https://developer.salesforce.com/docs/platform/apex-dev/references/knowledge/apex-forcecom-kbmanagement.md)**


    Users can write, publish, archive, and manage articles using Apex in addition to the Salesforce user interface.

- **[Promoted Search Terms](https://developer.salesforce.com/docs/platform/apex-dev/references/knowledge/apex-forcecom-promoted-search-terms.md)**


    Promoted search terms are useful for promoting a Salesforce Knowledge article that you know is commonly used to resolve a support issue when an end user’s search contains certain keywords. Users can promote an article in search results by associating keywords with the article in Apex (by using the SearchPromotionRule sObject) in addition to the Salesforce user interface.

- **[Suggest Salesforce Knowledge Articles](https://developer.salesforce.com/docs/platform/apex-dev/references/knowledge/apex-forcecom-kb-suggestions.md)**


    Provide users with shortcuts to navigate to relevant articles before they perform a search. Call `Search.suggest(searchText, objectType, options)` to return a list of Salesforce Knowledge articles whose titles match a user’s search query string.
