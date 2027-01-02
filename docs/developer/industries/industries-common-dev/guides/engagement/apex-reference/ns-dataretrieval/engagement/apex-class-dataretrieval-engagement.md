---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f26912d394acb9e930c84d0209b2b0d0c682dee0a566bc9bac2802b8b5183f63
title: Engagement Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-reference/ns-dataretrieval/engagement/apex-class-dataretrieval-engagement.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-dataretrieval-engagement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a6e0dd01b3c7400aed5f97067400f8476f7596548457e726a7e628d3d018067
products:
  - Industry Solutions
---

# Engagement Class

Stores the object name and ID of an engagement record. An engagement record represents an engagement interaction, a messaging session, or a voice call between a customer and an agent.

## Namespace

[DataRetrieval](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-dataretrieval.md)

- **[Engagement Constructors](#engagement-constructors)**

  Use the `Engagement` constructor to initialize the `Engagement` class that associates an engagement record ID with the API name of the engagement object.

**See Also**

- [https://help.salesforce.com/s/articleView?id=ind.engagement.htm&type=5](https://help.salesforce.com/s/articleView?id=ind.engagement.htm&type=5)
- [https://help.salesforce.com/s/articleView?id=ind.engagement_get_engagements_invocable_action_considerations.htm&type=5](https://help.salesforce.com/s/articleView?id=ind.engagement_get_engagements_invocable_action_considerations.htm&type=5)

## Engagement Constructors

Use the `Engagement` constructor to initialize the `Engagement` class that associates an engagement record ID with the API name of the engagement object.

The `Engagement` class includes these constructors.

- **[Engagement(recordId, objectApiName)](#engagementrecordid-objectapiname)**

  Creates an instance of the `DataRetrieval.Engagement` class to associate an engagement record ID with the API name of the engagement object.

- **[Engagement()](#engagement)**

  Creates an instance of the `DataRetrieval.Engagement` class.

### `Engagement(recordId, objectApiName)`

Creates an instance of the `DataRetrieval.Engagement` class to associate an engagement record ID with the API name of the engagement object.

#### Signature

`public Engagement(String recordId, String objectApiName)`


#### Parameters

- _recordId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    ID of the engagement record that’s associated with the interaction between a customer and an agent.

- _objectApiName_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    API name of the engagement object that’s associated with the interaction between a customer and an agent.

### `Engagement()`

Creates an instance of the `DataRetrieval.Engagement` class.

#### Signature

`public Engagement()`

