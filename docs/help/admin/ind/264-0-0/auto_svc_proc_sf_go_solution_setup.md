---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b01e37a786aa994f33cf2ec6b35240ec54470e9006b298f1127d082f7e6a166
title: Get Started with Automotive Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_svc_proc_sf_go_solution_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_svc_proc_sf_go_solution_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 538a59912753437dbd0373984428a5f0d3a76147856e28c7c69179cfd077e7b7
description: Before you start using Automotive Service Processes, review the product navigation.
products:
  - Automotive
release: "264"
---
# Get Started with Automotive Service Processes

Before you start using Automotive Service Processes, review the product navigation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, find, and select **Salesforce Go**.
2. Enter Automotive Service Processes in the Search field, and select **Automotive Service Processes**.
3. Click **Set Up**.
    
    Users can choose between a Standard Installation, which automatically installs all solutions, or a Custom Installation to select specific features within the bundle to install.
4. For a Standard Installation, click **Start**, and then click **Install**.
    1. The installation automates configuration by enabling features such as Automotive Foundation and Vehicle and Asset Finance Foundation.
    2. The installation also validates and installs sample data, such as Account, Product, Vehicle, Vehicle Definition, Asset, Financial Account, Party Financial Asset, Financial Account Party, and Financial Account Party Financial Asset records.
    3. If the installation fails, to view the logs, click **View Error Log** on the Automotive Service Processes page. If the problem persists, contact Salesforce Customer Support.
5. For a Custom Installation, click **Start**.
    1. For the required features, choose to install sample data by selecting **Include Sample Data**.
    2. For the optional features, select the features you wish to set up, select **Include Sample Data** for the available features, if needed, and then click **Next**.
    3. Click **Install**.
6. Post the installation, configure these steps to finish setting up the service process templates.
    1. Set up the Unified Catalog template.
    2. Connect your Salesforce and MuleSoft instances.
    3. Create integration definitions.
    4. Configure the Action Launcher for the service processes.
        
        See [Service Process Automation with Unified Catalog](https://help.salesforce.com/s/articleView?id=ind.auto_setup_service_process_uc.htm&type=5&language=en_US).