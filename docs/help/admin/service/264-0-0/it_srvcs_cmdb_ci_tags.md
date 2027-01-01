---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c11e559acea243cea81e70102ff5df8d4da6adac5568c60ff47e40473633298d
title: Configuration Item Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_ci_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_ci_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfc6fc2f6136c95320d0868853b4d86c8425b18b93d251c5268bd7815a9f8090
description: Use configuration item (CI) tags to group and organize CIs across your CMDB. Tags are flexible labels that help teams filter, identify, and manage related CIs more efficiently. Apply tags manually or populate them through discovery, imports, and APIs. Teams can use tags to represent operational, business, or environment-specific metadata across different CI types.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configuration Item Tags

Use configuration item (CI) tags to group and organize CIs across your CMDB. Tags are flexible labels that help teams filter, identify, and manage related CIs more efficiently. Apply tags manually or populate them through discovery, imports, and APIs. Teams can use tags to represent operational, business, or environment-specific metadata across different CI types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

A tag consists of a label that helps identify or classify a CI. You can associate multiple tags with a single CI. Teams can then use these tags to filter and locate related CIs across the CMDB. You can create tags as key-value pairsor as single-value tags. For example, an organization can use these tags:

**Key-value tags**

- `Environment:Production`
- `BusinessService:Payments`
- `MaintenanceWindow:Saturday`

**Single-value tags**

- CloudDiscovered
- CustomerManaged

CI tags are available in:

- CI records
- List view filters
- Search experiences
- Discovery processes
- APIs

Discovery and import processes can automatically associate tags with CIs when CIs are added to CMDB. During CI import, CMDB also imports tags associated with configuration items.

For more information on how to create tags in a CI record page, [Create Configuration Item Tag](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_citags_create.htm&release=264.0.0&type=5 "Create a configuration item (CI) tag to classify CIs and improve search and filtering across CMDB records, lists, and workflows . Use tags to represent operational, business, or environment-specific metadata on a CI record.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example A cloud operations team discovers Linux servers across AWS, Azure, and on-premises environments. The team applies tags such as Environment:Production and CloudDiscovered to identify production infrastructure quickly across the CMDB. During an incident investigation, operators can filter CIs using these tags to identify affected systems more efficiently.

- **[Create Configuration Item Tag](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_citags_create.htm&release=264.0.0&type=5)**  
    Create a configuration item (CI) tag to classify CIs and improve search and filtering across CMDB records, lists, and workflows . Use tags to represent operational, business, or environment-specific metadata on a CI record.