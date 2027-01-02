---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f160f5bb7354b49b2a8b780de4f8ba60d94b8f3d57cd9683710fa180f38167c
title: knowledge:articleCaseToolbar
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-knowledge-articlecasetoolbar.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-knowledge-articlecasetoolbar.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9012b1eb50717db6551a3d7b016e437ed72aaf8f0930aee14032f3ce80abe08b
products:
  - Salesforce Platform
---

# knowledge:articleCaseToolbar

UI component used when an article is opened from the case detail page. This component shows current case information and lets the user attach the article to the case.

## Example

An example of an 'FAQ' custom article-type template that uses this component

```visualforce
<apex:page standardController="FAQ__kav" sidebar="false" >
    <knowledge:articleCaseToolbar
        rendered="{!$CurrentPage.parameters.caseId != null}"
        caseId="{!$CurrentPage.parameters.caseId}"
        articleId="{!$CurrentPage.parameters.id}" />
    <h1>{!FAQ__kav.Title}</h1><br />
 </apex:page>
```

## Attributes

| Attribute Name | Attribute Type | Description                                                                                             | Required? | API Version | Access |
| -------------- | -------------- | ------------------------------------------------------------------------------------------------------- | --------- | ----------- | ------ |
| `articleId`    | String         | Id of the current article.                                                                              | Yes       | 43.0        |        |
| `caseId`       | String         | Id of the current case.                                                                                 | Yes       | 43.0        |        |
| `id`           | String         | An identifier that allows the component to be referenced by other components on the page.               |           | 14.0        | global |
| `includeCSS`   | Boolean        | Specifies whether this component must include the CSS. Default is true.                                 |           | 43.0        |        |
| `rendered`     | Boolean        | Specifies whether the component is rendered on the page. If not specified, this value defaults to true. |           | 14.0        | global |
