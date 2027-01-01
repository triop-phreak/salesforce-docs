---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c407c6208d2e0bb181b938643294bbfcdfbe3941cedd46bc03e19ed042a07e27
title: "Simplified SLA Setup: Configure Entitlements and Milestones"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_simplified_sla_setup_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_simplified_sla_setup_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a13a0ece5994af020e046ddb6fd5a0353a98e55673edfec3116548ce19853772
description: Configure SLA Management (previously Entitlement Management) with fewer steps with a simplified user interface. The new configuration interface is more intuitive and accessible, reduces implementation efforts, and improves the overall user experience.
products:
  - Service Cloud
release: "264"
---
# Simplified SLA Setup: Configure Entitlements and Milestones

Configure SLA Management (previously Entitlement Management) with fewer steps with a simplified user interface. The new configuration interface is more intuitive and accessible, reduces implementation efforts, and improves the overall user experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

In the new setup interface, these are the key changes in terminology:

- Entitlement Management is called SLA Management.
- Entitlement Processes are called SLA Policies.

1. From Setup, enter Entitlement Settings in the Quick Find box, then select **Entitlement Settings**.
2. Enable **Simplified SLA Setup** and save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

Entitlement versioning isn't available in the new setup experience. If you update an SLA policy, the updated version will be the only version that exists. If you still wish to use entitlement versioning, switch back to the older setup experience.

- **[SLA Policies](https://help.salesforce.com/s/articleView?id=service.sla_policy_parent.htm&release=264.0.0&type=5)**  
    SLA Policies (known as entitlement process in the older setup experience) are timelines that include all the steps (or milestones) that your support team must complete to resolve support records like cases or work orders. Each policy includes the logic necessary to determine how to enforce the correct service level for your customers.
- **[Milestones](https://help.salesforce.com/s/articleView?id=service.sla_milestones_parent.htm&release=264.0.0&type=5)**  
    Milestones represent required, time-dependent steps in your support process, like first response or case resolution times. Milestones are added to SLA policies to ensure that support reps resolve support records correctly and on time.
- **[Automatically Apply Entitlements to Cases and More](https://help.salesforce.com/s/articleView?id=service.auto_mapping_entitlements.htm&release=264.0.0&type=5)**  
    Automatically apply the correct entitlements and consecutively the correct SLA policy to cases, work orders, and incidents based on predefined rules. This reduces manual effort and ensures compliance, improving service rep productivity, and minimizing SLA violations. This feature is available only with the new simplified setup experience.