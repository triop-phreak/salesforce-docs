---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baee5e19b64bf333a0c623a0fb04a3eddfe5be5142295688dcda1c770f12d1fa
title: Data Streams Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/action_launcher_data_streams_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.action_launcher_data_streams_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4812be1d3de9a7fec44eeefd989789077ccf38c7e98bac55198e425525d05a31
description: Install Recommended Record Selectable Actions and Recommended Service Processes data kits to configure data streams. Think of these kits as pre-built recipes for moving data. The data streams take information about available actions and service processes from your existing Salesforce records. They then automatically map this information into a standardized, organized format, making it ready for use.
products:
  - Manufacturing
release: "264"
---
# Data Streams Configuration

Install Recommended Record Selectable Actions and Recommended Service Processes data kits to configure data streams. Think of these kits as pre-built recipes for moving data. The data streams take information about available actions and service processes from your existing Salesforce records. They then automatically map this information into a standardized, organized format, making it ready for use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

The data streams get actions and service processes from the Record Action Selectable Item Extract Salesforce object and the Service Process Product Category Product Extract Salesforce object, respectively, and map the objects to the Record Action Selectable Item Extract data model object (DMO) and the Service Proc Prodt Catg Prodt Extract DMO, respectively.

- **[Provide Access to Salesforce Objects](https://help.salesforce.com/s/articleView?id=ind.action_launcher_provide_object_access.htm&release=264.0.0&type=5)**  
    To get actions and service processes, data streams need access to the Record Action Selectable Item Extract and Service Process Product Category Product Extract Salesforce objects, respectively.
- **[Deploy the Recommended Record Selectable Actions Data Kit](https://help.salesforce.com/s/articleView?id=ind.action_launcher_recommendedrecordactionselectableactions_install_data_kit.htm&release=264.0.0&type=5)**  
    To get actions from the Record Action Selectable Item Extract Salesforce object, install deploy the Recommended Record Selectable Actions data kit.
- **[Deploy the Recommended Service Processes Data Kit](https://help.salesforce.com/s/articleView?id=ind.action_launcher_recommendedserviceprocesses_install_data_kit.htm&release=264.0.0&type=5)**  
    To get service processes from the Service Process Product Category Product Extract Salesforce object, deploy the Recommended Service Processes data kit.