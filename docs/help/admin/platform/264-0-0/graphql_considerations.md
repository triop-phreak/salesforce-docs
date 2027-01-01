---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f301dcb3098b7d6d608f7332b41c440c2951c626466cd6bb06b851564a866807
title: Considerations for Salesforce Connect Adapters for GraphQL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/graphql_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.graphql_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e30e0c65c6732679abec2760af1e2b2fa72055ded72c5022169cbda8d62c0013
description: Understand the special behaviors, limits, and recommendations for using the Salesforce Connect adapter for Amazon GraphQL.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Considerations for Salesforce Connect Adapters for GraphQL

Understand the special behaviors, limits, and recommendations for using the Salesforce Connect adapter for Amazon GraphQL.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Developer</strong> Edition</p>
            <p style="margin-bottom:0;">Available for an extra cost in:
              <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- To support query pagination, the GraphQL schema must include the first field of type `int` and after field of type `string`. See [Understand GraphQL Schema Requirements](https://help.salesforce.com/s/articleView?id=platform.graphql_requirements.htm&release=264.0.0&type=5) and [GraphQL: Pagination](https://graphql.org/learn/pagination/).

- **[Understand GraphQL Schema Requirements](https://help.salesforce.com/s/articleView?id=platform.graphql_requirements.htm&release=264.0.0&type=5)**  
    The Salesforce Connect adapter for GraphQL requires that the GraphQL schema adhere to a specific format.

#### See Also

- [Salesforce Connect Adapter for GraphQL](https://help.salesforce.com/s/articleView?id=platform.graphql_adapter_about.htm&release=264.0.0&type=5 "GraphQL is a standard query language that allows applications to flexibly access required data and provides a modern way to integrate applications. Unlike traditional REST APIs, GraphQL provides granularity in specifying fields and relationships and is more efficient.")
- [Set Up Salesforce Connect to Access External Data Exposed via GraphQL](https://help.salesforce.com/s/articleView?id=platform.graphql_setup.htm&release=264.0.0&type=5 "Provide users access to external databases managed via GraphQL and integrate data in Salesforce so that they have a complete view of the business.")