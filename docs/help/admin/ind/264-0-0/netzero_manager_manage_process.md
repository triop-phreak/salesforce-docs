---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e9f682c29df827316dd0478059f8ac03cadf9ab1f0ef79d295179e3ba6c9b0d
title: Manage Carbon Accounting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_manage_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d671ffb2eb6e331e69f939e291bf647109a8156b5bf9e0ea6b854dbf382cf2c8
description: Boost productivity and manage your carbon accounting projects by using Net Zero Cloud.
products:
  - Net Zero
release: "264"
---
# Manage Carbon Accounting

Boost productivity and manage your carbon accounting projects by using Net Zero Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Use Net Zero Cloud’s predefined set of stages to work through the carbon footprinting process. The stage is a required field on the carbon footprint record. View an individual record’s stage in the process or on the kanban view in the Carbon Footprint tab.

Carbon footprinting process includes these stages:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:32.467532467532465%"> <col style="width:67.53246753246754%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Emission Source Confirmation</td><td class="slds-cell-wrap" style="vertical-align:top;"><span>Net Zero Cloud</span> Manager confirms whether to include an individual building or vehicle asset in the carbon footprint.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data Collection</td><td class="slds-cell-wrap" style="vertical-align:top;">Enters all energy consumption records. For example, enter monthly energy usage from utility bills.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data Gap Filling</td><td class="slds-cell-wrap" style="vertical-align:top;">For any missing energy consumption records, fill energy use data gaps.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data Validation</td><td class="slds-cell-wrap" style="vertical-align:top;"><span>Net Zero Cloud</span> Manager determines whether the initial data is accurate.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Renewable Energy Allocation</td><td class="slds-cell-wrap" style="vertical-align:top;">Adds the renewable energy allocation information to the energy consumption records.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Internal Audit</td><td class="slds-cell-wrap" style="vertical-align:top;">An internal auditor validates the energy consumption and carbon footprint information.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Audit</td><td class="slds-cell-wrap" style="vertical-align:top;">An external auditor validates the carbon footprint information.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Completed</td><td class="slds-cell-wrap" style="vertical-align:top;">The validated carbon footprint record is complete.</td></tr></tbody></table>

Manage carbon accounting using Kanban boards, which is a visual representation of a workflow. Kanban boards track multiple individual workflow components through the workflow stages. Use a kanban view while working with your carbon footprint records to visually track where each record is in the footprinting process.

The default kanban view is All. To create your own list view and Kanban board:

1. From the Net Zero Cloud app, click the **Carbon Footprint** tab.
2. Create a list view that contains the fields and filters that you require to organize your data.
3. From Display As, select ![The Kanban image from the Display As dropdown.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/kanban_display_as.png).
4. Select the record type to view.
    
    ![The Carbon Footprint record All list view displays the stages in a path. Records in that stage are displayed under the stage. Drag records to change the stages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/carbon_footprint_stages.png)
5. Drag records to change the stage.

Communicate the changes to your stakeholders. Use Chatter to @mention internal Net Zero Cloud team members. These conversations become part of the record and provide historical context for the decisions made at key stages of the project.