---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f36c7b1c8467a16d5ed60d251625560d3b05cbbd516ea0b65ce30e8b60384ba7
title: Promoted Search Terms
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/knowledge/apex-forcecom-promoted-search-terms.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-forcecom-promoted-search-terms.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65e416af6c3ebf5db9b093dfe947075b2ec7afcb814e2d6128ff3c65e0a2b6e4
products:
  - Salesforce Platform
---

# Promoted Search Terms

Promoted search terms are useful for promoting a Salesforce Knowledge article that you know is commonly used to resolve a support issue when an end user’s search contains certain keywords. Users can promote an article in search results by associating keywords with the article in Apex (by using the SearchPromotionRule sObject) in addition to the Salesforce user interface.

Articles must be in published status (with a `PublishSatus` field value of `Online`) for you to manage their promoted terms.

## Example

This code sample shows how to add a search promotion rule. This sample performs a query to get published articles of type MyArticle\_\_kav. Next, the sample creates a SearchPromotionRule sObject to promote articles that contain the word “Salesforce” and assigns the first returned article to it. Finally, the sample inserts this new sObject.



```apex
// Identify the article to promote in search results
List<MyArticle__kav> articles = [SELECT Id FROM MyArticle__kav WHERE PublishStatus='Online' AND Language='en_US' AND Id='Article Id' WITH USER_MODE];

// Define the promotion rule
SearchPromotionRule s = new SearchPromotionRule(
    Query='Salesforce',
    PromotedEntity=articles[0]);

// Save the new rule
insert as user s;

```

To perform DML operations on the SearchPromotionRule sObject, you must enable Salesforce Knowledge.
