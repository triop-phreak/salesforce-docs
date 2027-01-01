---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a492b90de1ee0138862702e90d66817649e6f82ea1d222b5f6391e437f4a2e7
title: Coexistence of CME Managed Package and Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_coexistence_of_cme_managed_package_and_revenue_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_coexistence_of_cme_managed_package_and_revenue_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13743136ca0a38d043ce928e5bc5095fe843b0802c2d753f58fa2f960e3be20f
description: The CME Managed Package (CME MP) and Revenue Cloud (RC) can run in the same Salesforce org, but with certain constraints and guidelines. Coexistence relies on custom implementation-based isolation. The platform doesn’t enforce a boundary between the two apps (CME MP and RC) on the shared standard objects they use. These objects include Product, Pricebook, Order, and Asset. Establishing and maintaining that boundary requires deliberate configuration.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Coexistence of CME Managed Package and Revenue Cloud

The CME Managed Package (CME MP) and Revenue Cloud (RC) can run in the same Salesforce org, but with certain constraints and guidelines. Coexistence relies on custom implementation-based isolation. The platform doesn’t enforce a boundary between the two apps (CME MP and RC) on the shared standard objects they use. These objects include Product, Pricebook, Order, and Asset. Establishing and maintaining that boundary requires deliberate configuration.

- **[Overview](https://help.salesforce.com/s/articleView?id=ind.comms_overview.htm&release=264.0.0&type=5)**  
    This guide provides insights on what to expect when CME MP and RC operate side by side in the same org independently, without interoperating. It covers design-time configuration, including setup, metadata, and data model, and run time behavior, including user flows, automation, and UI.
- **[Prerequisites for CME MP and RC Coexistence](https://help.salesforce.com/s/articleView?id=ind.comms_prerequisites.htm&release=264.0.0&type=5)**  
    Establish the org-level baseline before any co-existence configuration begins.
- **[Design Time Considerations for CME Managed Package and RC Coexistence](https://help.salesforce.com/s/articleView?id=ind.comms_design_time_considerations_for_cme_managed_package_and_rc_coexistence.htm&release=264.0.0&type=5)**  
    Design time covers all configuration tasks that an admin, product designer, pricing designer, or fulfillment designer completes before end users interact with the system. This includes designing products, pricing, promotions, catalogs, offers, fulfillment, and so on. The CME product Lightning page is assigned to CME MP apps (Product Designer, Industries CPQ, and Pricing Designer), and the RC product page to RC apps (Product Catalog Management, Price Management, RC).
- **[Managing Admin and Batch Jobs in Coexistence Setup](https://help.salesforce.com/s/articleView?id=ind.comms_managing_admin_and_batch_jobs_in_coexistence_setup.htm&release=264.0.0&type=5)**  
    Covers the admin or batch jobs available in CME MP and RC.
- **[Run Time Behavior in CME Managed Package and RC Coexistence](https://help.salesforce.com/s/articleView?id=ind.comms_run_time_behavior_in_cme_managed_package_and_rc_coexistence.htm&release=264.0.0&type=5)**  
    Run time covers what CME MP and RC users actually see and do in the system. The boundary rule differs by operating model. Under separate users, the assigned app (CME MP or RC) is the single source of truth for what each user experiences. Permissions enforce the boundary by restricting each user to their app's surfaces. Under shared users, where a shared user carries both apps (CME MP and RC). Permissions can no longer enforce the boundary, it shifts to the record's differentiator such as record type or SourceApp\_\_c, supported by app-scoped surfaces and validation rules. The differentiator and validation rules are the intended enforcement mechanism under a shared user; because how completely they prevent cross-app record creation depends on your configuration, validate enforcement in your environment. All run-time surfaces such as listing pages, record pages, actions, and automation, should be configured to respect this boundary.
- **[Common Entities Access](https://help.salesforce.com/s/articleView?id=ind.comms_common_entities_access.htm&release=264.0.0&type=5)**  
    This section covers the common entities access in general some of these might be covered in the individual sections previous.
- **[Custom Flows, Triggers, and Automations](https://help.salesforce.com/s/articleView?id=ind.comms_custom_flows_triggers_and_automations.htm&release=264.0.0&type=5)**  
    This section covers the Apex triggers, Flow processes, and Platform Event subscribers.
- **[Limitations for the CME MP and RC Coexistence](https://help.salesforce.com/s/articleView?id=ind.comms_limitations_for_the_cme_mp_and_rc_coexistence.htm&release=264.0.0&type=5)**  
    Running CME MP and RC on a shared org introduces limitations around account-level assetization, managed-package triggers, and platform behaviors. Behaviors such as global search and platform events are inherently org-wide and cannot be scoped per application. Most limitations carry no functional impact today; interim guidance and workarounds are provided where available, considering the remaining items for future validation.

#### See Also

- [Communication Cloud](https://help.salesforce.com/s/articleView?id=ind.comms_communications_and_media_clouds_34031.htm&language=en_US)
- [Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.revenue_lifecycle_management_get_started.htm&language=en_US)