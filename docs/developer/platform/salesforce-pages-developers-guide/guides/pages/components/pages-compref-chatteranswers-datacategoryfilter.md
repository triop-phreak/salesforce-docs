---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46c435d3696178eee2bc80ec840f7d92ea41fdc7d936915665d6eb96b9715112
title: chatteranswers:datacategoryfilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-chatteranswers-datacategoryfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chatteranswers-datacategoryfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f9bcc8eb2020993bd8e421c4393dbdb59ed0c1766e88641c37e17a52e527e25
products:
  - Salesforce Platform
---

# chatteranswers:datacategoryfilter

Chatter Answers data category filter, which let users filter feeds by data category. Use with other Chatter Answers components to create a customized experience for your Chatter Answers users.

## Example

This example displays the Chatter Answers datacategoryfilter component.

```visualforce

            <apex:page showHeader="true">
                <chatteranswers:datacategoryfilter communityId="09axx00000000HK"/>
            </apex:page>


```

## Attributes

| Attribute Name | Attribute Type | Description                                                                                                                  | Required? | API Version | Access |
| -------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- | ------ |
| `communityId`  | string         | Zone in which to display the feed.                                                                                           | Yes       | 29.0        |        |
| `id`           | String         | An identifier that allows the component to be referenced by other components in the page.                                    |           | 14.0        | global |
| `rendered`     | Boolean        | A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true. |           | 14.0        | global |
