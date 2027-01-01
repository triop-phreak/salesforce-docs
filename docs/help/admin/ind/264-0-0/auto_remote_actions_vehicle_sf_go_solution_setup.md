---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9418cbaa02700038a16dda0eceda5d0325a95eb318b7b6f678cdac8c4cca2616
title: Get Started with Remote Actions for Vehicles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remote_actions_vehicle_sf_go_solution_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remote_actions_vehicle_sf_go_solution_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48312fec0bc9fc78e63be47e33a17ca6f8cff2fb886bab7e86e1a97bfe5e8e30
description: Before you start using Remote Actions for Vehicles, review the product navigation.
products:
  - Automotive
release: "264"
---
# Get Started with Remote Actions for Vehicles

Before you start using Remote Actions for Vehicles, review the product navigation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, find, and select **Salesforce Go**.
2. Enter Remote Actions for Vehicles in the Search field, and select **Remote Actions for Vehicles**.
3. Click **Set Up**.
    
    Users can choose between a Standard Installation, which automatically installs all solutions, or a Custom Installation to select specific features within the bundle to install.
4. For a Standard Installation, click **Start**, and then click **Install**.
    1. The installation automates configuration by enabling features such as Automotive Foundation, Actionable Event Orchestration, Vehicle Connected Service, Vehicle Console, and Telemetry Definition and Action Management.
    2. The installation also validates and installs sample data, such as Account, Product, Vehicle, Vehicle Definition, and Asset records.
    3. If the installation fails, to view the logs, click **View Error Log** on the Remote Actions for Vehicles page. If the problem persists, contact Salesforce Customer Support.
5. For a Custom Installation, click **Start**.
    1. For the required features, choose to install sample data by selecting **Include Sample Data**.
    2. For the optional features, select the features you wish to set up, select **Include Sample Data** for the available features, if needed, and then click **Next**.
    3. Click **Install**.
6. Post the installation, configure these steps to finish setting up the remote action templates by clicking **Go to Setup**.
    1. Generate Telemetry Definition and Action Management service processes.
        
        See [Service Process Generation for Telemetry Action Definitions](https://help.salesforce.com/s/articleView?id=ind.auto_telemetry_defn_actn_mgmt_svc_proc_generation.htm&type=5&language=en_US).
    2. Connect your Salesforce and MuleSoft instances.
    3. Create a named credential.
    4. Create integration definitions.
        
        For detailed steps, see [Remote Actions for Vehicles](https://help.salesforce.com/s/articleView?id=ind.auto_connected_vehicle_remote_actions.htm&type=5&language=en_US).