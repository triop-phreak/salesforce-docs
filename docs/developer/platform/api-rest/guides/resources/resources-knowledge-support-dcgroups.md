---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ac9e588f7d80fb4b1eb53fa4f5dcf2994e2e0744cfef8a8da3a66b76d957fb3
title: Data Category Groups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-knowledge-support-dcgroups.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-knowledge-support-dcgroups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b88ff9828ad6a849005c152cf42fba9bcc1858da1f7e3daf2c3003eb2d305130
products:
  - Salesforce Platform
---

# Data Category Groups

Get data category groups that are visible to the current user. This resource is available in REST API version 38.0 and later.

Salesforce Knowledge must be enabled in your organization. This resource can be used in API version 38.0 and later. Use the language code format used in [Which Languages Does Salesforce Support?](https://help.salesforce.com/apex/HTViewHelpDoc?id=faq_getstart_what_languages_does.htm).

Only the user’s visible data categories are returned. A user might be able to see several sub trees in the category group, therefore, the top categories that are visible to the user in each group are returned.

## Syntax

**URI:** `/services/data/vXX.X/support/dataCategoryGroups`

**Method:** GET

**Formats:** JSON, XML

**Authentication:** `Authorization: Bearer token`

**HTTP headers**

**Accept:** Optional. Can be either `application/json` or `application/xml`.

**Accept-language:** Optional. Language to translate the categories. Any ISO-639 language abbreviation, and an ISO-3166 country code subtag in the HTTP Accept-Language header. Only one language accepted. If no language specified, the non-translated labels are returned.

**Input:**

string `sObjectName`: Required. `KnowledgeArticleVersion` only.

boolean `topCategoriesOnly`: Optional. Defaults to true

-   True returns only the top level categories.
-   False returns the entire tree.

**note:** All the input parameters are case-sensitive.

**Output:**

A list of the active data category groups that are visible to the current user in the site context. Returns id, name, label, and their top level categories or the entire data category group tree that are visible to the current user. The labels must be translated to the given language if they are available.

-   **Data Category Group List**

    This payload lists the active root Data Category Groups that can be used in other requests to return the data categories and articles related to it.

    ```nolang
    {
        "categoryGroups": [ Data Category Group, ....],
    }
    
    ```

    **note:** Returns only the active groups that are associated to the given entity (by `sObjectName`). Only `KnowledgeArticleVersion` is supported.

-   **Data Category Group**

    This represents an individual data category group, and its root category.

    ```nolang
    {
        "name": String,  // the unique name of the category group
        "label": String,  // returns the translated version if it is available
        "objectUsage" : String, // currently only "KnowledgeArticleVersion" is available.
        "topCategories": [ Data Category Summary, ....]
    }
    ```

-   **Data Category Summary**

    This provides a summary of data category information. The Summary and Detail responses share common properties, with the goal of providing only as much information as is necessary from associated resources.

    ```nolang
    {
        "name": String, // the unique name of the category
        "label":  String,  // returns the translated version if it is available
        "url":  URL,    // the url points to the data category detail API
    	"childCategories": [ Data Category Summary, ....] // null if topCategoriesOnly is true
    }
    ```

    **note:** The URL property is a pre-calculated path to the unique resource representing this data category, in this case it is a [Data Category Detail](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-knowledge-support-dcdetail.md#data-category-detail) API.


## Example

**Example Request**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/support/dataCategoryGroups?sObjectName=KnowledgeArticleVersion -H "Authorization: Bearer token"
```

**Example Response Body**

```nolang
{
  "categoryGroups" : [ {
	"label" : "Doc",
	"name" : "Doc",
	"objectUsage" : "KnowledgeArticleVersion",
	"topCategories" : [ {
  	"childCategories" : null,
  	"label" : "All",
  	"name" : "All",
  	"url" : "/services/data/v68.0/support/dataCategoryGroups/Doc/dataCategories/All?sObjectName=KnowledgeArticleVersion"
	} ]
  }, {
	"label" : "Manual",
	"name" : "Manual",
	"objectUsage" : "KnowledgeArticleVersion",
	"topCategories" : [ {
  	"childCategories" : null,
  	"label" : "All",
  	"name" : "All",
  	"url" : "/services/data/v68.0/support/dataCategoryGroups/Manual/dataCategories/All?sObjectName=KnowledgeArticleVersion"
	} ]
  } ]
}
```

