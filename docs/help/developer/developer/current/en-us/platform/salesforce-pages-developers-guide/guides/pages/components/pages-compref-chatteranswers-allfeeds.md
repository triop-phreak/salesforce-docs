---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58b0d663f91b9dc8143ed115fafd0fc00a60f7008eb20fdd35af1bed139a961c
title: chatteranswers:allfeeds
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-chatteranswers-allfeeds.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chatteranswers-allfeeds.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 205dab91d5beef97b080f20eab6e9ebea5534bbf5f98002e7428e69a638a1449
products:
  - Salesforce Platform
---

# chatteranswers:allfeeds

Displays the Chatter Answers application, including the feed, filters, profiles, and the Sign Up and Sign In buttons. Ext JS versions less than 3 should not be included on pages that use this component.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`articleLanguage`|String|The language in which the articles must be retrieved.| |24.0||
|`communityId`|id|Zone in which to display the feed.|Yes|24.0||
|`filterOptions`|String|You can select any of the following options as filters in the Q&A feed: 'AllQuestions', 'UnansweredQuestions', 'UnsolvedQuestions', 'SolvedQuestions', 'MyQuestions', 'MostPopular', 'DatePosted', 'RecentActivity'.| |24.0||
|`forceSecureCustomWebAddress`|Boolean|This attribute was deprecated in Salesforce API version 29.0 and has no effect on the page.| |24.0||
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`jsApiVersion`|Double|JavaScript API version| |24.0||
|`noSignIn`|Boolean|A flag that disables the sign-on option for the feed.| |24.0||
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|
|`useUrlRewriter`|Boolean|A flag that rewrites URLs based on the Sites URL Rewriter.| |24.0||

