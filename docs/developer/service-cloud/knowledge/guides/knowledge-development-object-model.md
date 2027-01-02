---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fbd60dbf97c73d7ddf16d4f41d33dbaca514cd9b782876fcd28c32a083a4324
title: Knowledge Object Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/knowledge-development-object-model.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/knowledge-development-object-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f06c1960308b4ffe96349ceff1345a6a698baeaad85a8f09758a012a805248b
products:
  - Knowledge
---

# Knowledge Object Model

The Knowledge object model is slightly different from other feature areas because it exposes a set of abstract Salesforce objects that aren’t directly used when you create articles. These abstract objects then contain concrete derivations that you do use when creating articles.

![Abstract and concrete objects](https://developer.salesforce.com/docs/media/knowledge/knowledge_abstract_concrete.png)

This architecture gives more flexibility to search behavior in support of Lightning Knowledge and Salesforce Classic.

## Core Knowledge Objects

The core abstract Knowledge objects are for a Knowledge article (KnowledgeArticle), and a set of versions of that article (KnowledgeArticleVersion). These versions can include different translations and historical versions of an article.

![Knowledge inheritance](https://developer.salesforce.com/docs/media/knowledge/knowledge_inheritance.png '{"class": "image-sm"}')

- [KnowledgeArticle](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticle.htm)—The abstract Knowledge article object. This object contains metadata about a knowledge article irrespective of the article's version, translation, or status.
- [KnowledgeArticleVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticleversion.htm)—The abstract Knowledge article version object. Whenever you create a draft of an article, it gets a new version number and a unique ID. Each translation of an article also has a version and ID. Each version is a KnowledgeArticleVersion record with the KnowledgeArticle record as the parent.

When you create knowledge articles, you create records with concrete Salesforce objects. These objects inherit from their abstract counterparts. By default, these concrete objects are named “Knowledge\_\_ka” for knowledge articles and “Knowledge\_\_kav” for knowledge article versions in Lightning Knowledge.

![Knowledge derivations](https://developer.salesforce.com/docs/media/knowledge/knowledge_derivations.png)

This diagram shows the default names in Lightning Knowledge for the concrete implementations, but you can change these names. The names always have the suffixes “\_\_ka” for knowledge articles and “\_\_kav” for knowledge article versions. You can change the “Knowledge” prefix by changing the Object Name for the Knowledge\_\_kav object in the Object Manager.

The concrete implementation contains any of your custom fields for a knowledge article. The Knowledge\_\_kav object also contains a “RecordTypeId” field, which is a record type used to describe the article structure, such as FAQ or Tutorial. Each record type can contain its own layouts. For example, an FAQ record type can use a special layout that displays custom fields such as “Question\_\_c” and “Answer\_\_c”.

In Salesforce Classic, the article structure is determined by the article type. Each knowledge article type has a different concrete implementation, for example FAQ\_\_kav, Tutorial\_\_kav. In Lightning Knowledge, one concrete object is used, for example, Knowledge\_\_kav, and instead the record type is used to associate an article with a unique article structure.

## Complete Knowledge Object Diagram

To see the relationship of Knowledge articles to other objects, let’s highlight some of the other important object relationships. In this diagram, the default value “Knowledge” is the article type name to illustrate the object mode. If you change this value in Setup, the prefix for each object with “\_\_” in the name is changed accordingly.

![Knowledge object model](https://developer.salesforce.com/docs/media/knowledge/knowledge_object_model.png)

These objects appear in this Knowledge object model. Each object links to its reference documentation for more information.

- [Case](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm)—A case, which is a customer issue or problem. Every article can be associated with a case using the [CaseArticle](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_casearticle.htm) object.
- [CaseArticle](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_casearticle.htm)—The association between a [Case](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm) and a [KnowledgeArticle](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticle.htm).
- [FeedComment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_feedcomment.htm)—A comment added to a feed for a knowledge article.
- [Knowledge\_\_DataCategorySelection](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledge__datacategoryselection.htm)—A data category that classifies an article.
- [Knowledge\_\_Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledge__feed.htm)—The feed for a knowledge article.
- [Knowledge\_\_ka](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledge__ka.htm)—The concrete object of a [KnowledgeArticle](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticle.htm).
- [Knowledge\_\_kav](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledge__kav.htm)—The concrete object of a [KnowledgeArticleVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticleversion.htm).
- Knowledge\_\_VersionHistory—The concrete object of a [KnowledgeArticleVersionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticleversionhistory.htm).
- Knowledge\_\_ViewStat—The concrete object of a [KnowledgeArticleViewStat](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticleviewstat.htm).
- Knowledge\_\_VoteStat—The concrete object of a [KnowledgeArticleVoteStat](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticlevotestat.htm).
- [KnowledgeArticle](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticle.htm)—The abstract Knowledge article object. This object contains metadata about a knowledge article irrespective of the article's version, translation, or status.
- [KnowledgeArticleVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticleversion.htm)—The abstract Knowledge article version object. Whenever you create a draft of an article, it gets a new version number and a unique ID. Each translation of an article also has a version and ID. Each version is a KnowledgeArticleVersion record with the [KnowledgeArticle](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticle.htm) record as the parent.
- [KnowledgeArticleVersionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticleversionhistory.htm)—Enables read-only access to the full history of an article.
- [KnowledgeArticleViewStat](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticleviewstat.htm)—Provides statistics on the number of views for the specified article.
- [KnowledgeArticleVoteStat](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticlevotestat.htm)—Provides the weighted rating for the specified article.
- [LinkedArticle](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_linkedarticle.htm)—A knowledge article that is attached to a work order, work order line item, or work type.
- LinkedArticleFeed—The comment feed on a linked article.
- LinkedArticleHistory—The history of changes made to tracked fields on a linked article.
- [WorkOrder](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorder.htm)—Field service work to be performed for a customer.
- [WorkOrderLineItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorderlineitem.htm)—A subtask on a work order in field service.
- [Vote](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_vote.htm)—A vote that a user has made on a knowledge article.
  - Using Vote is allowed for Knowledge Article objects but not for Knowledge Article Version objects.
  - Only one vote record can exist per knowledge article per user.Voting isn’t allowed by Site Guest Users.
  - Vote allows multiple types of values for the "Type" field, but only "Up" and "Down" are allowed for Knowledge Articles.
