---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 979e298914e45843e0276d1b37a26fe9d45df57f60bf211dfb3f1f894d081469
title: chatteranswers:feeds
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-chatteranswers-feeds.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chatteranswers-feeds.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 279d06bf1b25f550c3acde91b43ec3ef16640350ac0c6af294dbd6a3b05c1c29
products:
  - Salesforce Platform
---

# chatteranswers:feeds

Chatter Answers feed, which let users browse questions and articles and post replies to questions within a zone. Use with other Chatter Answers components to create a customized experience for your Chatter Answers users.

## Example

This example displays the Chatter Answers feeds component.

```visualforce

            <apex:page showHeader="true">
                <chatteranswers:feeds communityId="09axx00000000HK"/>
            </apex:page>


```

## Attributes

| Attribute Name    | Attribute Type | Description                                                                                                                  | Required? | API Version | Access |
| ----------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- | ------ |
| `articleLanguage` | String         | The language in which the articles must be retrieved.                                                                        |           | 29.0        |        |
| `communityId`     | String         | Zone in which to display the feed.                                                                                           | Yes       | 29.0        |        |
| `id`              | String         | An identifier that allows the component to be referenced by other components in the page.                                    |           | 14.0        | global |
| `jsApiVersion`    | Double         | JavaScript API version                                                                                                       |           | 29.0        |        |
| `noSignIn`        | Boolean        | A flag that disables the sign-on option for the feed.                                                                        |           | 29.0        |        |
| `rendered`        | Boolean        | A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true. |           | 14.0        | global |
| `useUrlRewriter`  | Boolean        | A flag that rewrites urls based on the Sites URL Rewriter.                                                                   |           | 29.0        |        |
