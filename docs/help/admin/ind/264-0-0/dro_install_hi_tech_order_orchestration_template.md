---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf2e80aada13d2b2b2d08b91ab57bc58240ab895984dccd8798e0a14a0dfbe8f
title: Install the High Tech Order Orchestration Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_install_hi_tech_order_orchestration_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_install_hi_tech_order_orchestration_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3ea27d735a4f610e5ee696450abdb0a28bb3d254cb1f3f832b20b078e814205
description: Install the preconfigured High Tech Order Orchestration Template from Salesforce Go. Use its products, fulfillment steps, dependencies, and automations as a starting point for common high tech order scenarios.
products:
  - Revenue Cloud
release: "264"
---
# Install the High Tech Order Orchestration Template

Install the preconfigured High Tech Order Orchestration Template from Salesforce Go. Use its products, fulfillment steps, dependencies, and automations as a starting point for common high tech order scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32209e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32209e63 ">To configure Dynamic Revenue Orchestrator and install the High Tech Order
              Orchestration solution by using Salesforce Go:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32209e63 ">DRO Admin USer</td>

          </tr>
        </tbody>
      </table>

Before installing the template, review your existing billing-schedule and assetization automations. The template includes automations for these processes, which can cause duplicate processing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note After it’s installed, you can’t uninstall a Salesforce Go solution.

1. Configure Dynamic Revenue Orchestrator in Salesforce Go. Skip this step if it’s already configured.
    
    1. From Setup, in the Quick Find box, enter Salesforce Go, and then select **Salesforce Go**.
    2. Go to the Features tab, and filter by Revenue Cloud.
    3. View and turn on Dynamic Revenue Orchestrator.
    
    The configuration can take a few minutes. Wait until it’s complete before installing the template.
2. Turn on Billing. For more information, see [Turn On Billing in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_setup_enable.htm&language=en_US).
3. Install the High Tech Order Orchestration solution in Salesforce Go.
    
    1. From Setup, in the Quick Find box, enter Salesforce Go, and then select **Salesforce Go**.
    2. Select **Revenue Cloud** and then filter by the Data Packs content type.
    3. Open High Tech Order Orchestration, and review the solution details and installation requirements.
    4. Click **Set Up**.
    5. To monitor the configuration status, in Setup, find and select **Go Accelerate**, and then click **Solution Deployment Monitoring**.
        
        Salesforce Go assigns the solution permissions, validates the solution, and installs the metadata and data.
    
    The complete solution installs six technical products, one fulfillment workspace, product fulfillment scenarios, fulfillment step groups and definitions, dependencies, and supporting automations.

#### See Also

- [Design Orchestration with the High Tech Order Orchestration Template](https://help.salesforce.com/s/articleView?id=ind.dro_hi_tech_order_orchestration_template.htm&release=264.0.0&type=5 "Use the High Tech Order Orchestration Template as a starting point for orders that combine project work, hardware assembly, software provisioning, billing, and revenue scheduling.")