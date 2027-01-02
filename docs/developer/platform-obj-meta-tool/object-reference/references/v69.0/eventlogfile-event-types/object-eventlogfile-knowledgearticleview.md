---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 427e77d8b89be0f5f8c66110f29a5acec5f64335c915303cb38ef175dac1b588
title: Knowledge Article View Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-knowledgearticleview.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-knowledgearticleview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7688ee53b3c9729f1b23c0306906c25e9d3ed21ad5dc72041542b1f157bd7cbe
products:
  - Salesforce Platform
---

# Knowledge Article View Event Type

Knowledge Article View events contain user activity with your knowledge base.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### ARTICLE_ID

- **Type**: Id
- **Description**: The 15-character ID of the article.
- **Example**: `00Dxx0000001gEb`

### ARTICLE_STATUS

- **Type**: Character
- **Description**: The status of the article.
- **Possible values**:

  - `D` - Draft
  - `O` - Online
  - `A` - Archived

### ARTICLE_VERSION

- **Type**: Number
- **Description**: Article version number.
- **Example**: `2`

### ARTICLE_VERSION_ID

- **Type**: Id
- **Description**: The 15-character ID of the article version.
- **Example**: `ka0R00000005rt6`

### CONTEXT

- **Type**: String
- **Description**: Context of the request.
- **Possible values**:

  - `Apex`
  - `API`
  - empty string

### ENTITY

- **Type**: String
- **Description**: Entity requested.
- **Example**: `Knowledge__kav`

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `KnowledgeArticleView`.

### LANGUAGE

- **Type**: String
- **Description**: ISO code of the language.
- **Example**: `en_US`

### LARGE_LANGUAGE_MODEL

- **Type**: String
- **Description**: The name of the large language model (LLM) that generated the knowledge article version.

### LAST_VERSION

- **Type**: Boolean
- **Description**: `True` if it is the last version.
- **Possible values**:

  - `True`
  - `False`

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### SESSION_ID

- **Type**: String
- **Description**: Session ID of the request.
- **Example**: `gV7pCSW2vGaaJNFi3GSpuPIjNbKVbSxRvx34LJsIvuc=`

### TIMESTAMP

- **Type**: String
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `20130715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`

### USER_TYPE

- **Type**: Character
- **Description**: User type of the request.
- **Possible values**:

  - `A` - App
  - `C` - Customer Portal
  - `P` - Partner Portal
  - `G` - guest
