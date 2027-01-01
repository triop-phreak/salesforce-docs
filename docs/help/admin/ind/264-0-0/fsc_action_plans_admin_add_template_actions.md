---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80c28d9334e8e0855514cd5e34abed41f3d620d8ebf5a883dee0e84cdeeeb0a7
title: Add Actions to the Action Plan Template Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_admin_add_template_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_add_template_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7106440ac20af5c070280ac585e075decf853fe0582e9ed65426bd926b62c400
description: Add or remove quick actions available in the highlights panel on an action plan template record page. Show or hide actions based on the user profile or the console app.
products:
  - Manufacturing
release: "264"
---
# Add Actions to the Action Plan Template Record Page

Add or remove quick actions available in the highlights panel on an action plan template record page. Show or hide actions based on the user profile or the console app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

1. Open the action plan template record that you want to add quick actions for.
2. From the Setup menu on a record page, click **Edit Page**.
3. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)
    
    Note You can’t use the default Highlights Panel component to configure dynamic actions.
    
    Drag the new **Highlights Panel** component onto the canvas. The component properties appear in the properties pane.
4. Configure dynamic actions for the new Highlights Panel component.
    1. Click **Upgrade Now**.
    2. Select **Start from Scratch** on the Dynamic Actions window and click **Next**.
    3. Click **Finish**.
5. Click **Add Action** and select the quick actions you want to show on the Highlights Panel.
    
    You can also set the visibility for a specific action based on the user profile or the console app.