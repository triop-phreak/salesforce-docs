---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ebcd19ad5264ded97ba0ab942beb77e85953ec16c16bbd057479e3917c14f16
title: chatteranswers:aboutme
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-chatteranswers-aboutme.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chatteranswers-aboutme.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00ce46879b77e639e587665614cade999a9f8ca0625113fd7a1d863648fd1a7f
products:
  - Salesforce Platform
---

# chatteranswers:aboutme

Chatter Answers profile box which contains the user photo, username, the Edit my settings link, and the Sign out link. The profile box is accessible only to authenticated users. Use with other Chatter Answers components to create a customized experience for your Chatter Answers users.

## Example

This example displays the Chatter Answers aboutme component.

```visualforce

            <apex:page showHeader="true">
                <chatteranswers:aboutme communityId="09axx00000000HK"/>
            </apex:page>


```

## Attributes

| Attribute Name | Attribute Type | Description                                                                                                                  | Required? | API Version | Access |
| -------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- | ------ |
| `communityId`  | String         | Zone in which to display the feed.                                                                                           | Yes       | 29.0        |        |
| `id`           | String         | An identifier that allows the component to be referenced by other components in the page.                                    |           | 14.0        | global |
| `noSignIn`     | Boolean        | A flag that disables the sign-on option for the feed.                                                                        |           | 29.0        |        |
| `rendered`     | Boolean        | A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true. |           | 14.0        | global |
