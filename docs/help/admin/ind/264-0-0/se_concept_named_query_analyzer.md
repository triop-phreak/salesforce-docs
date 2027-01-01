---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c43dd7590f1f4bd24d9b0a79600101a24db4406a25f26202984b5a4d5909e59
title: Diagnose Sync Issues with the Named Query Analyzer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_named_query_analyzer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_named_query_analyzer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f30ed9e6d6e1d30992fdea76e0c4ba03e7fb0f9c8b8078f48dc137a3c3f423d
description: Use the Named Query Analyzer to review named query setup, complexity, and dependencies.
products:
  - Consumer Goods
release: "264"
---
# Diagnose Sync Issues with the Named Query Analyzer

Use the Named Query Analyzer to review named query setup, complexity, and dependencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Use the Named Query Analyzer tool to get clear insights into your named query setup. You can ‌simulate named query execution, review the complexity of Salesforce Object Query Language (SOQL) statements, and view query dependencies.

## Simulate Query Execution

Validate query configurations virtually, eliminating the need for physical device testing. The tool generates a report when you run a named query for a specific user and client app ID, such as DSD or Hybrid. This report lists the SOQL statements used and shows the dependency tree for that user. You can view the report in the tool or download it as a text file for further analysis.

## Visualize Dependencies

Named queries use a nested structure to maximize reuse of the existing queries. Named queries may depend on other queries to fetch related data. For example, fetching an Account can include ‌a related Contact. The Named Query Analyzer Tool shows these nested relationships as a Call Tree. The hierarchical view in Call Tree shows the full chain of dependencies for your named query and makes it easier to identify missing data or duplicate records.

The Summary Statistics section in Call Tree provides a high-level health check of your configuration, including:

- Assess query complexity: Review the total number of named queries, distinguishing between simple, standalone queries (leaf queries) and those that trigger complex dependency chains.
- Audit SOQL impact: Measure database load by reviewing the total count of SOQL statements and identifying specific queries with the highest SOQL counts that could affect performance limits.
- Usage frequency: Identify critical usage points by finding the named queries that are most frequently referenced by other queries.

## Using Named Query Analyzer

Turn on the **Display Named Query Analyzer Tool** setting in Sync Settings. Then, from the Sync Configuration tab, click **Named Queries**. On the Named Queries page, click **NQ Analyzer**.