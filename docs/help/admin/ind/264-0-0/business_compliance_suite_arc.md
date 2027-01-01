---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b5bdfaf233326f2e2aedfd53cfc84d3e73e5120c3fb7e237f93a75e4e123a5f
title: ARC for Process Compliance Navigator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_arc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_arc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4833faa6218b553d52c6b7d3b8992625308995ada1b012b005661fca13d9be25
description: Actionable Relationship Center (ARC) lets you view your customers’ relationships in an easy-to-navigate graph. Process Compliance Navigator prebuilt ARC graph templates show Regulation Version, Regulation Clause Version, Business Operations Process, Compliance Control Version, Compliance Policy Version, and Compliance Policy Clause Version objects and relationships.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# ARC for Process Compliance Navigator

Actionable Relationship Center (ARC) lets you view your customers’ relationships in an easy-to-navigate graph. Process Compliance Navigator prebuilt ARC graph templates show Regulation Version, Regulation Clause Version, Business Operations Process, Compliance Control Version, Compliance Policy Version, and Compliance Policy Clause Version objects and relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

ARC templates for Process Compliance Navigator

- Regulation Version: The template shows records related to a Regulation Version in a graph. The child nodes show the relationships of Business Operations Process, Compliance Control Version, and Compliance Policy Clause Version to the Regulation Version.
- Regulation Clause Version: The template shows records related to a Regulation Clause Version in a graph. The child nodes show the relationships of Business Operations Process, Compliance Control Version, and Compliance Policy Clause Versions to the Regulation Clause Version.
- Business Operations Process: The template shows records related to a Regulation Clause Version in a graph. The child nodes show the relationships of Regulation Clause Version, Compliance Control Version, and Compliance Policy Clause Versions to the Business Operations Process.
- Compliance Control Version: The template shows records related to a Compliance Control Version in a graph. The child nodes show the relationships of Business Operations Process, Regulation Clause Versions, and Compliance Policy Clause Versions to the Compliance Control Version.
- Compliance Policy Version: The template shows records related to a Compliance Policy Version in a graph. The child nodes show the relationships of Business Operations Process, Compliance Control Versions, and Regulation Clause Versions to the Compliance Policy Version.
- Compliance Policy Clause Version: The template shows records related to a Compliance Policy Clause Version in a graph. The child nodes show the relationships of Business Operations Process, Compliance Control Versions, and Regulation Clause Versions to the Compliance Policy Clause Version.

- **[Create ARC Graphs for Compliance by Using Templates](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_arc_templates.htm&release=264.0.0&type=5)**  
    Build Actionable Relationship Center (ARC) graphs quickly by using preconfigured ARC relationship graph templates.

#### See Also

- [_Salesforce Help:_ Actionable Relationship Center](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_overview.htm&language=en_US)