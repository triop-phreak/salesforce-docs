---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fade2e6029cbe50efa29f54dfbe955f5f1342b216b0de5219bedca2479554a44
title: Energy and Utilities Cloud Application Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_energy_and_utilities_cloud_application_suite.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_energy_and_utilities_cloud_application_suite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53933cce81b92caec09632455e09b5018ddaaacd25ffc530b82e16aae009efaf
description: Energy and Utilities sales and service apps are available as standard applications in your org along with other standard applications like Clean Energy Programs, Contractor Portal, and Program Management Console. Service apps include Agent Console and Self-Service Portal. Standard applications allow faster and easier installation, improved scalability, and access to all standard features in the Salesforce platform.
products:
  - Energy and Utilities
release: "264"
---
# Energy and Utilities Cloud Application Suite

Energy and Utilities sales and service apps are available as standard applications in your org along with other standard applications like Clean Energy Programs, Contractor Portal, and Program Management Console. Service apps include Agent Console and Self-Service Portal. Standard applications allow faster and easier installation, improved scalability, and access to all standard features in the Salesforce platform.

### Required Editions

Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Energy and Utilities Cloud</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note For apps using the Energy and Utilities Cloud managed package, see [Energy & Utilities Cloud Managed Package Application Suite](https://help.salesforce.com/s/articleView?id=ind.energy_t_vlocity_energyutilities_cloud_applicationsuite_283279.htm&release=264.0.0&type=5 "Energy & Utilities Cloud Managed Package Application Suite provides configurable modules built on top of the core Energy & Utilities Cloud platform. These applications enable energy suppliers and utility companies to assist customers with setting up services, changing services, billing inquiries, meter reads, field service, and more.").

Here are some of the considerations for using standard applications:

- Standard applications use an enhanced data model. You can’t use the managed package data model and the enhanced data model at the same time. There is no migration process between the two data models.
- If you already have the managed package applications, you must migrate data, processes, and UI components to the enhanced data model in order to use standard applications. Standard applications don’t use data already defined in custom objects in your org.
- Standard applications may not work as expected with CME managed package components, including Industries EPC, CPQ, and Order Management.
- Standard applications work only on orgs that use Standard Omnistudio Content and Runtime. To know more, see [Communications, Media, and Energy (CME) Support for OmniStudio Standard Runtime](https://help.salesforce.com/s/articleView?id=ind.cme_support_for_omnistudio_standard_runtime.htm&type=5&language=en_US)
- A Learning Trial org for standard applications is separately available from that for managed package applications. This trial org may have different sample data from what you see in the managed package application.

Using standard applications provides these opportunities:

- Greater flexibility and capability to consume features from other Salesforce clouds such as Einstein and Data 360.
- No need to install, configure, or maintain the CME managed package.
- Improved performance.
- Easier and faster deployment of apps using standard Salesforce tools and processes.

Learn more about the setup tasks for each standard app:

- **[Discover and Set Up Energy & Utilities Features with Salesforce Go](https://help.salesforce.com/s/articleView?id=ind.energy_discover_and_set_up_energy_utilities_features_with_salesforce_go.htm&release=264.0.0&type=5)**  
    Explore, set up and configure, and monitor usage of Energy & Utilities Cloud features in one streamlined setup location. Access content resources, such as videos, online tours, Trailhead, and Salesforce Help articles, to learn about features, and get help with configuration, all without leaving the setup page. Discover more Energy & Utilities features and add-on licenses that are available based on your Salesforce edition. And if you’ve turned on the Your Account app, you can quickly buy add-on licenses for some products directly from Salesforce Go.
- **[Enable Sales and Service Apps](https://help.salesforce.com/s/articleView?id=ind.energy_enable_service_apps.htm&release=264.0.0&type=5)**  
    To access the standard sales and service functionalities in Energy and Utilities Cloud, enable the Energy and Utilities Service Apps and Sales for Energy and Utilities settings. These settings grant access to applications such as the Agent Console, the Self-Service Portal, and standard sales features.
- **[Energy and Utilities Cloud Sales](https://help.salesforce.com/s/articleView?id=ind.energy_energy_and_utilities_sales_features.htm&release=264.0.0&type=5)**  
    With Energy & Utilities Cloud Sales, your sales reps can build a product catalog, compare tariffs, quote multisite deals, and manage multisite promotions. Set up the features your business needs, and then extend them as your product offerings grow.
- **[Agent Console](https://help.salesforce.com/s/articleView?id=ind.ene_agent_console.htm&release=264.0.0&type=5)**  
    Equip your service reps with a 360-degree view of your customers using the Agent Console. The Agent Console app provides reps with usage statistics, interaction history, and a range of other tools that help them respond quickly and minimize the resolution times of customer issues.
- **[Self-Service Portal](https://help.salesforce.com/s/articleView?id=ind.energy_self_service_portal.htm&release=264.0.0&type=5)**  
    Provide full control of utility accounts to your customers and delight them with a simple interface for common customer actions. With the Self-Service Portal, your customers can pay their bills, set up autopay, address high bill concerns, track usage metrics, and even request a transfer of service locations.
- **[Clean Energy Program Management](https://help.salesforce.com/s/articleView?id=ind.energy_clean_energy_programs_overview.htm&release=264.0.0&type=5)**  
    Clean Energy Program Management provides the foundations of a connected experience for utilities, contractors, and customers through a single system.
- **[New Connections and Program Management](https://help.salesforce.com/s/articleView?id=ind.energy_new_connections_and_program_management.htm&release=264.0.0&type=5)**  
    Manage the full lifecycle of new grid connection requests, from application intake through design, permitting, construction, and energization.
- **[Emergency Management](https://help.salesforce.com/s/articleView?id=ind.energy_emergency_management.htm&release=264.0.0&type=5)**  
    Coordinate emergency response operations by managing incidents, dispatching service resources, and tracking service restoration within Energy & Utilities. During outages and emergencies, utility companies must rapidly identify affected areas, mobilize qualified service resources, and restore service while complying with labor union agreements. With Emergency Management in Energy & Utilities, dispatchers and incident commanders can manage the full emergency response lifecycle, from incident creation through crew dispatch and restoration tracking.