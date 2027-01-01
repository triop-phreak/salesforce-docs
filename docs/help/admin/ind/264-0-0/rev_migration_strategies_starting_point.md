---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32399f73f3c3217562cbdbaf2085f4ccf831f528c0a097e4061fa8cd29e0c74c
title: Evaluate Your Salesforce CPQ Org Complexity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_strategies_starting_point.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_strategies_starting_point.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b3605c509d70c182c87f798d2e7802a79a5ec9bc7eb6bba1f3fd40d158977a2
description: The complexity of your Salesforce CPQ org is the most important factor for strategy selection. Use this table to identify where your company falls across each dimension.
products:
  - Revenue Cloud
release: "264"
---
# Evaluate Your Salesforce CPQ Org Complexity

The complexity of your Salesforce CPQ org is the most important factor for strategy selection. Use this table to identify where your company falls across each dimension.

  
| Complexity Dimension | Lower Complexity | Higher Complexity |
| --- | --- | --- |
| Product catalog | Smaller catalog, standard bundles, limited attribute use | Large catalog, deeply nested bundles, extensive attribute variation, significant unused or retired products |
| Pricing logic | Standard price books, basic discounts, few or no quote calculator JavaScript methods | Stacked price rules, quote calculator plug-ins, complex pricing waterfall, custom quote and group-level rollups, multi-currency, margin guardrails, consumption-based pricing |
| Asset and subscription base | Smaller and straightforward install base, short contract terms | Large install base, complex Multidimensional Quoting (MDQs), long-term contracts with mid-term amendment history |
| Custom code | Minimal Apex, few or no plugins, no custom LWCs | Extensive quote calculator and page security Apex plug-ins, custom Apex triggers, custom Lightning components or Visualforce pages |
| Integrations | Standalone or single integration | Integrations with multiple systems having CPQ object dependencies, such as Enterprise Resource Planning (ERP), billing, and provisioning systems |
| Geographic scope | Single region or currency | Multi-region, multi-currency, multi-entity, potentially multi-org, tax and shipping calculations |

Most companies find that they fall at different levels across different dimensions. The overall pattern matters more than any single dimension.

- Companies with mostly lower-complexity dimensions have more flexibility in strategy selection.
- Companies with mostly higher-complexity dimensions benefit from a deeper investment in catalog rationalization and pricing redesign, and are likely to get the most value from the [Full Rationalization strategy or Reimagine strategy](https://help.salesforce.com/s/articleView?id=ind.rev_migration_strategies_details.htm&release=264.0.0&type=5 "Whether you're looking for a partial migration or a direct lift-and-shift, learn about the four strategies that show you the migration path from CPQ to Revenue Cloud. Each strategy reflects a different balance between speed, business disruption, and access to Revenue Cloud capabilities. Choosing the right strategy early shapes the scope of your catalog design, pricing logic, and data migration effort.").

After you've evaluated the complexity profile of your Salesforce CPQ org, learn about the [various migration strategies](https://help.salesforce.com/s/articleView?id=ind.rev_migration_strategies_details.htm&release=264.0.0&type=5 "Whether you're looking for a partial migration or a direct lift-and-shift, learn about the four strategies that show you the migration path from CPQ to Revenue Cloud. Each strategy reflects a different balance between speed, business disruption, and access to Revenue Cloud capabilities. Choosing the right strategy early shapes the scope of your catalog design, pricing logic, and data migration effort.").