---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dfaf5f3b6cbbffb02b071f56e5b5927693d6367b84198921fecf3c3a4809f24
title: support:caseFeed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-support-casefeed.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-support-casefeed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 878e31909baef6648da7d72ec21787f83c7155a3f0aad20e3b5197a777a6b53d
products:
  - Salesforce Platform
---

# support:caseFeed

The Case Feed component includes all of the elements of the standard Case Feed page, including the publishers (Email , Portal, Log a Call, and Internal Note), case activity feed, feed filters, and highlights panel. This component can only be used in organizations that have Case Feed enabled.

## Example

This example displays the Case Feed component.

```visualforce

            <apex:page standardController="Case" showHeader="true">
                <support:caseFeed id="myCaseFeed" caseId="{!case.id}"/>
            </apex:page>


```

## Attributes

| Attribute Name | Attribute Type | Description                                                                                                                  | Required? | API Version | Access |
| -------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- | ------ |
| `caseId`       | id             | Case ID of the record for which to display the Case Feed.                                                                    | Yes       | 26.0        |        |
| `id`           | String         | An identifier that allows the component to be referenced by other components in the page.                                    |           | 14.0        | global |
| `rendered`     | Boolean        | A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true. |           | 14.0        | global |
