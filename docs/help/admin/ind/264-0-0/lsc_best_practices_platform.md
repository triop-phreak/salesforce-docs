---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5165b27e06cad645b319aff6a5919ee8e0c47d74634bd112d5bb6bdb299ed96c
title: Salesforce Platform Best Practices for Life Sciences Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_best_practices_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_best_practices_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a8717c0ed163610c5936ac52c314b35f8042c9e9178dcf388517c6a69b1cdee
description: Review Salesforce Platform best practices gathered by Salesforce from partners, clients, and professional services. Adopt these insights for your own implementation.
products:
  - Life Sciences
release: "264"
---
# Salesforce Platform Best Practices for Life Sciences Cloud

Review Salesforce Platform best practices gathered by Salesforce from partners, clients, and professional services. Adopt these insights for your own implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## API Best Practices

- No apex triggers or workflows on firing of APEX REST Reads/Inserts.
- Operation choice (Insert (fastest) -> Update -> Upsert).
- Record sizes matter (3 MB limit).
- Optimize sharing (Use less sharing models).

To learn more, see [API Best Practices and Use Cases](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/api_best_practices_use_cases.html).

## Indexes

To make queries faster, ensure there are proper indexes and external IDs for fields that are in the 'where' clause.

Indexes must be below these thresholds to be useful:

- Custom Indexes: Lower of (10% of 1M + 5% over 1M) or 333,333.
- Standard Indexes: Lower of (30% of 1M + 15% over 1M) or 1M.

Indexes modified by “AND” and “OR":

- AND – Below 20% of total records or 666K for custom index.
- OR – Below 10% of total records or 333K in summation of all indexes.

Predicates that won’t use indexes:

- Not equal to (i.e. “!=“).
- NOT (i.e. NOT IN).

To learn more, see [Indexes](https://developer.salesforce.com/docs/atlas.en-us.salesforce_large_data_volumes_bp.meta/salesforce_large_data_volumes_bp/ldv_deployments_infrastructure_indexes.htm).

## Page Layout Section Header Translations

You cannot custom translate standard section headers. The Salesforce Platform automatically translates them based on the user's language settings. They are not configurable via the Translation Workbench. If you want custom translation, hide the standard section header and create a new custom section header. You can translate this custom section header using Translation Workbench.

Avoid using standard sections in the layouts. Always use custom sections.

## Reports

- Use report filters
- Pre-aggregate data
- De-normalize data
- Use a data warehouse

To learn more, see [Reporting](https://developer.salesforce.com/docs/atlas.en-us.salesforce_large_data_volumes_bp.meta/salesforce_large_data_volumes_bp/ldv_deployments_best_practices_reporting.htm).

## Sharing Best Practices

Avoid over protection. Follow a pattern of least-privilege. Don't nest groups deeply.

To learn more, see [Best Practices for Optimizing Sharing Performance](https://help.salesforce.com/s/articleView?id=platform.security_sharing_performance.htm&language=en_US).

## Skinny Tables

Salesforce can create skinny tables to contain frequently used fields and to avoid joins. This can improve the performance of certain read-only operations. Skinny tables are kept in sync with their source tables when the source tables are modified. If you want to use skinny tables, contact Salesforce Customer Support.

Advantages of skinny tables include:

- Better Cache Utilization
- Reduced Joins
- Invisible to End users
- Supported in reports, list views and SOQL queries

To learn more, see [Skinny Tables](https://developer.salesforce.com/docs/atlas.en-us.salesforce_large_data_volumes_bp.meta/salesforce_large_data_volumes_bp/ldv_deployments_infrastructure_skinny_tables.htm).

## Web Browser Considerations

Use separate browser contexts when you access different Salesforce environments such as sandboxes or multiple production instances. Otherwise, cookies and session info can get mixed up and cause problems such as corruption issues with the organization and Life Sciences Cloud functionality. Examples of separate browser contexts include using different Chrome users/people, Firefox profiles, or browser extensions that create separate contexts.

All incognito/private browser windows share a common set of cookies. You can use an incognito/private window to separate from an org logged into a non-incognito/private window. However, it may cross cookies when using multiple incognito/private windows for multiple org logins.