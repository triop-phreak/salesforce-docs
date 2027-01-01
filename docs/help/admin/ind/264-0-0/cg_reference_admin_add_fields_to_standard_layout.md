---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cbf2918d8ef06790cb42aba6a8f7359e441b71bad9094514852162385a05df1
title: Promotion Integration Configuration Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_add_fields_to_standard_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_add_fields_to_standard_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75117e1f6899449f8947758dae5067498bfdbab37424566b3e235b1588984666
description: When you upgrade the managed package, all promotion integration configuration fields aren’t part of the standard layout. Enable the Trade Promotion Management to Retail Execution promotion integration feature by adding the configuration fields to the standard layout.
products:
  - Consumer Goods
release: "264"
---
# Promotion Integration Configuration Fields

When you upgrade the managed package, all promotion integration configuration fields aren’t part of the standard layout. Enable the Trade Promotion Management to Retail Execution promotion integration feature by adding the configuration fields to the standard layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important For all users that have retail and trade promotion licenses, ensure to enable read and edit access for the configuration fields of the Promotion Template and Advanced Promotion objects. Users with inadequate access can face errors during the promotion save and transfer process.

Here’s the list of configuration fields that you must add to the page layout of various objects in the Object Manager.

  
| Object | Field Label | Section |
| --- | --- | --- |
| Product | Planning Key | Identification |
| Customer Extension | Transfer Record Identifier | Identification |
| Promotion Template | Is Transfer Relevant | Promotion Transfer |
| Promotion Template | Transfer Sales Org | Promotion Transfer |
| Promotion Template | Transfer Lead Time | Promotion Transfer |
| Promotion Template | Transfer Follow Up Time | Promotion Transfer |
| Promotion Template | Target Promotion Template | Promotion Transfer |
| Promotion Template | Transfer Relevant Phases | Promotion Transfer |
| Promotion Template | Ignore Time When Deleting The Promotion | Promotion Transfer |
| Advanced Promotion | Source Promotion | Main Information |
| Tactic Template | Target Tactic Template | Promotion Transfer |
| Promotion Template Tactic Template | Is Transfer Relevant | Identification |
| Sales Organization | Sales Org Admin | Identification |

#### See Also

- [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US)
- [Field Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)