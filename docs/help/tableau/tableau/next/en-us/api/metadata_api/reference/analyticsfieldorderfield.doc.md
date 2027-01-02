---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 750bdbedc2b54beceb9ef89d222833ac1e1affc5c75f516cf62fbcc4354c6a1f
title: AnalyticsFieldOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/analyticsfieldorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/analyticsfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: bfee59648f16d5be578305d0b4213fa3b0227497dce87c6d37b5832c4a97609d
---
_menu_ Types

ENUM

# AnalyticsFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum AnalyticsFieldOrderField {  - # Sort by id - ID - }   `

## [_link_](#require-by) Require by

- [AnalyticsFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/analyticsfieldsortorder.doc.html "AnalyticsFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")