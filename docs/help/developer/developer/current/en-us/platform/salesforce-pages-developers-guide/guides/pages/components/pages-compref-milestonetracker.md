---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c887c136f183a00c038357a7cb09fc3b7fc9f765eb701214f8c79385cc04796
title: apex:milestoneTracker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-milestonetracker.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-milestonetracker.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4079f613643b8fc5207fddfc0a9bd4df59733e4cac31710bdc0e14d9fa21af31
products:
  - Salesforce Platform
---

# apex:milestoneTracker

Displays the milestone tracker.

## Example

This example displays the milestone tracker.

```visualforce

        	<apex:page standardController="Case" showHeader="true">
        		<apex:milestoneTracker entityId="{!case.id}"/>
        	</apex:page>


```

## Attributes

| Attribute Name | Attribute Type | Description                                                                                                                  | Required? | API Version | Access |
| -------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- | ------ |
| `entityId`     | String         | Entity ID of the record for which to display the milestones.                                                                 | Yes       | 29.0        |        |
| `id`           | String         | An identifier that allows the component to be referenced by other components in the page.                                    |           | 14.0        | global |
| `rendered`     | Boolean        | A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true. |           | 14.0        | global |
