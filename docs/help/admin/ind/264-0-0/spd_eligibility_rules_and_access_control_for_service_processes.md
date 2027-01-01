---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93c547c65399d68934c1babc57ab571f5eee65d8b0fff9176c96e6eb61ad7201
title: Eligibility Rules and Access Control for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_eligibility_rules_and_access_control_for_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_eligibility_rules_and_access_control_for_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53fa5a7d3409c310ab81049befa071e1d7e65eef2cbb2d456fdf49200688eb08
description: Integrate Service Process Studio with Product Catalog Management to enable controlled access for service processes. Configure customer eligibility rules and user access control for service processes so that your users and customers see only the relevant service processes in the Action Launcher.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Eligibility Rules and Access Control for Service Processes

Integrate Service Process Studio with Product Catalog Management to enable controlled access for service processes. Configure customer eligibility rules and user access control for service processes so that your users and customers see only the relevant service processes in the Action Launcher.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.spd_prerequisites_to_configure_eligibility_rules_and_user_access_control_for_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing the service process definitions in Service Process Studio with Product Catalog Management.">required licenses</a></td></tr></tbody></table>

When you sync service process definitions with Product Catalog Management, your service processes are available as service process products. When service processes are listed as products, you can use the prebuilt capabilities in Product Catalog Management to associate the service processes with a catalog and with one or more catalog categories, and define service process qualification rules.

Define the context structure or scenario in which you want to determine the service process qualification. Use the context definition and the service process qualification rule in an expression set to evaluate whether a service process qualifies for the specified context. Add the catalog and the expression set names in the Action Launcher properties so that when an agent searches for service process products in the Action Launcher, only those service process products, which are qualified for the agent or the customer are shown.

- **[Prerequisites to Configure Eligibility Rules and User Access Control for Service Processes](https://help.salesforce.com/s/articleView?id=ind.spd_prerequisites_to_configure_eligibility_rules_and_user_access_control_for_service_processes.htm&release=264.0.0&type=5)**  
    To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing the service process definitions in Service Process Studio with Product Catalog Management.
- **[Enable Service Process Definition Sync with Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.spd_enable_service_process_definition_sync_with_product_catalog_management.htm&release=264.0.0&type=5)**  
    To sync service process definitions and list them as service process products in Product Catalog Management, enable the integration between Service Process Studio and Product Catalog Management.
- **[Configure Eligibility Rules and User Access Control for Service Processes](https://help.salesforce.com/s/articleView?id=ind.spd_configure_eligibility_rules_and_user_access_control_for_service_processes.htm&release=264.0.0&type=5)**  
    Control which service processes are visible for your users and customers in the Action Launcher.