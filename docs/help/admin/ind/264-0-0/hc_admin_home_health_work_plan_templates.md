---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac552868928c564fe5879bc4c22112a693dd4e2d7135e1e622495b2746e28c47
title: Define Work Plan Templates for Home Health Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_work_plan_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_work_plan_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f07861786e4a8b95617f10c9e86d86db479d699fdf5de25fb5af25edd2cc283b
description: Set up work plan templates for work types and use them to generate work plans for the work orders created for those work types. Work plan templates add tasks to scheduled visits that the field resource must complete before ending each visit. These tasks can be simple checklist items, or they can launch flows that the field resource can use to capture data for your org.
products:
  - Health
release: "264"
---
# Define Work Plan Templates for Home Health Visits

Set up work plan templates for work types and use them to generate work plans for the work orders created for those work types. Work plan templates add tasks to scheduled visits that the field resource must complete before ending each visit. These tasks can be simple checklist items, or they can launch flows that the field resource can use to capture data for your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

- **[Enable Work Plans for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_enable_selection_rules.htm&release=264.0.0&type=5)**  
    To automatically create work plans from work plan templates, you must first enable the setting in Setup.
- **[Create Work Plan Templates for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_work_plan_template.htm&release=264.0.0&type=5)**  
    Each work plan template record represents a group of tasks that a field resource must perform as part of a visit.
- **[Create Work Plan Template entries for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_work_plan_template_entry.htm&release=264.0.0&type=5)**  
    Each task under a work plan template’s group is represented using work plan template entry records and their associated work step entry record.
- **[Define Work Plan Selection Rules for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_define_work_plan_selection_rules.htm&release=264.0.0&type=5)**  
    Work Plan Selection Rules determine when you use work plan templates to generate work plans for work orders. Health Cloud checks the values of certain fields on Work Order records, and then generates work plans from templates if those values match the selection rules that you define for different templates. Make sure you've already created records for the conditions you want to select. For example, create the necessary work types and service territories.