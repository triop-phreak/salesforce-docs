---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f32029c33135af2817190c377bec41fdd6934d37f35ec380543e10ea1c350e0c
title: Support Knowledge with REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-knowledge-support.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-knowledge-support.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e86cfe7ba3fc19e760913d0123e178dd7d29487059779011f2b13bb057c1612
products:
  - Salesforce Platform
---

# Support Knowledge with REST API

Knowledge Support REST APIs allow both authorized and guest users to retrieve the user’s visible data categories and their associated articles. This resource is available in REST API version 38.0 and later.

Authenticated users need the `UserProfile.apiEnabled` permission, Knowledge enabled in the organization, read rights on the article type, and any other knowledge specific permission or preference that controls visibility to articles.

Guest users need the `Guest Access to the Support API` preference enabled on the relevant Site, Knowledge enabled in the organization, and read rights on the article type and article channel that controls the visibility for guest users.

## Syntax

**URI:** `/services/data/vXX.X/support`

**Method:** GET

**Formats:** JSON, XML

**Authentication:** `Authorization: Bearer token`

## Example

**Example Response Body**

```nolang
{
"dataCategoryGroups" : "/services/data/vXX.X/support/dataCategoryGroups",
"knowledgeArticles" : "/services/data/vXX.X/support/knowledgeArticles"
:
} 

```

-   **[Data Category Groups](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-knowledge-support-dcgroups.md)**  


    Get data category groups that are visible to the current user. This resource is available in REST API version 38.0 and later.

-   **[Data Category Detail](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-knowledge-support-dcdetail.md)**  


    Gets data category details and the child categories by a given category. This resource can be used in API version 38.0 and later.

-   **[Articles List](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-knowledge-support-artlist.md)**  


    Get a page of online articles for the given language and category through either search or query. This resource is available in REST API version 38.0 and later.

-   **[Articles Details](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-knowledge-support-artdetails.md)**  


    Gets all online article fields, accessible to the user. This resource is available with article IDs in REST API version 38.0 and later, and this resource is available with article URL names in version 44.0 and later.


