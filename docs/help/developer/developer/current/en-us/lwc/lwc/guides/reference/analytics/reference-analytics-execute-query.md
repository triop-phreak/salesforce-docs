---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 828bb4bd12b8f5886c17f5c0686b4a1d65b28fdf42b75b068d83221e5e982f5e
title: executeQuery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-execute-query.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-execute-query.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87599b0ba8875f6927a029f510b5183ea431890e9e9e27ea85d9961d5b807c06
products:
  - Salesforce Platform
---
# `executeQuery`

Executes a CRM Analytics query written in Salesforce Analytics Query Language (SAQL) or standard SQL.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { executeQuery } from 'lightning/analyticsWaveApi';

export default class ExecuteQuery extends LightningElement {
  query = '<YOUR SAQL QUERY>'; // or generate SAQL for dynamic query

  get computedQuery() {
    if (!this.query) { return undefined; }
      return {
        query: this.query;
      }
  }

  @wire(executeQuery, {
    query: '$computedQuery'
  })
  onExecuteQuery({data, error}) {
    if (error) {
      console.log(`executeQuery(${computedQuery}) ERROR:`, error);
    } else if (data) {
      console.log('executeQuery results RESPONSE:', data.results.records);
      console.log('executeQuery metadata RESPONSE:', data.results.metadata);
    }
  }
}
```

## CRM Analytics API Resource

```html
POST /wave/query
```

`executeQuery` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_query.htm).

## Parameters

| Parameter Name  | Type   | Description                                                                    | Required?                                  |
| --------------- | ------ | ------------------------------------------------------------------------------ | ------------------------------------------ |
| `query`         | String | The query string to execute.                                                   | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `queryLanguage` | String | The query language. The default is SAQL.<ul><li>`SAQL`</li><li>`SQL`</li></ul> |                                            |
| `timeZone`      | String | The timezone for the query.                                                    |                                            |

## Returns

- `data`—[Literal JSON](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_literal_json.htm) query results
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

**See Also**

- [_CRM Analytics REST API Developer Guide:_ Query CRM Analytics Data with the Query API](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_rest_api_query_data.htm)
- [_CRM Analytics REST API Developer Guide:_ Query Resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_query.htm)
