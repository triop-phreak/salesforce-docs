---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78d5b1c827a276ce3554643c1a9305ce332992f3dc86ac1a77246979b2bbd06a
title: Enable and Configure Multi-Resource Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_up_multiresource.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_up_multiresource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 326809241f2adae5ee9dfa50ae26f38aa2a004b191f2bf095804e40852cc598d
description: "Multi-resource scheduling lets users create appointments that include more than one required service resource. An appointment can have a maximum of five required service resources: one primary required service resource plus four required service resources, including asset resources."
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Enable and Configure Multi-Resource Scheduling

Multi-resource scheduling lets users create appointments that include more than one required service resource. An appointment can have a maximum of five required service resources: one primary required service resource plus four required service resources, including asset resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Considerations for Multi-Resource Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_multiresource_considerations.htm&release=264.0.0&type=5)**  
    In multi-resource scheduling, a primary service resource anchors the appointment and must be marked required. The primary service resources are the only service resources whose skills are matched to the skill requirements for an appointment. Other required service resources are matched to the appointment based on their availability and the primary resource’s service territory. Resources not marked required are considered optional.
- **[Enable Multi-Resource Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_enable_multiresource.htm&release=264.0.0&type=5)**  
    Turn on Multi-Resource Scheduling to let users schedule groups of resources, as well as assets, for customer appointments.
- **[Update Field-Level Security for Multi-Resource Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_update_fls_multiresource.htm&release=264.0.0&type=5)**  
    Update the field-level security settings on the Primary Resource field on the Assigned Resource object for all user profiles that need to access multi-resource scheduling.