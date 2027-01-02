---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0100dbe8bdf4105eda9f00b75900b5d93e4b8d8779fb1c9f74245ded50274646
title: chatteranswers:feedfilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-chatteranswers-feedfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chatteranswers-feedfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16ad016e9870b865b061a7b2e0448c2ad35305cb75255dcb37ffadd7d4a48b8b
products:
  - Salesforce Platform
---

# chatteranswers:feedfilter

The feed filter lets users sort and filter the feeds that appear in Chatter Answers.

## Example

This example displays the Chatter Answers feedfilter component.

```visualforce

            <apex:page showHeader="true">
                <chatteranswers:feedfilter/>
            </apex:page>


```

## Attributes

| Attribute Name  | Attribute Type | Description                                                                                                                                                                                     | Required? | API Version | Access |
| --------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- | ------ |
| `filterOptions` | String         | The options show in Chatter Answers Filter, can be 'AllQuestions', 'UnansweredQuestions', 'UnsolvedQuestions', 'SolvedQuestions', 'MyQuestions', 'MostPopular', 'DatePosted', 'RecentActivity'. |           | 29.0        |        |
| `id`            | String         | An identifier that allows the component to be referenced by other components in the page.                                                                                                       |           | 14.0        | global |
| `rendered`      | Boolean        | A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.                                                                    |           | 14.0        | global |
