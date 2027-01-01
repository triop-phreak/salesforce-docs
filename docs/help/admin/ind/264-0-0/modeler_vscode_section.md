---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e4e1ddd038e06836f77a316779f71078d5cf301085dc616b68944f990249a1b
title: Section Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_section.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_section.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 262f3418824328df7780b65ff1931bafb5814ac977b7759a9897037f1bfe5d3b
description: The Section element defines a generic section that encapsulates smaller logical units than pages and contains one or more areas. A section should never split across multiple display screens at run time. A section can cover a portion of a display screen or all of it.
products:
  - Consumer Goods
release: "264"
---
# Section Control

The Section element defines a generic section that encapsulates smaller logical units than pages and contains one or more areas. A section should never split across multiple display screens at run time. A section can cover a portion of a display screen or all of it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The table lists the attributes available in the Section element.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| sectionName | Section name | Main | Yes |
| sectionPattern | Defines the pattern to use for this section | DashboardSection | Yes |
| showInfoArea | Predefined attribute for DashboardUI | Boolean | Only for the DashboardSection pattern |
| showPasswordChangeButton | Predefined attribute for DashboardUI | Boolean | Only for the DashboardSection pattern |
| showLogOffButton | Predefined attribute for DashboardUI | Boolean | Only for the DashboardSection pattern |

- **[sectionPattern Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_sectionpattern.htm&release=264.0.0&type=5)**  
    Use sectionPattern to define the pattern to use for a section.