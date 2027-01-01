---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f30985505088463ba53772f291210b4f1658084e44aa847673a623b47b92c946
title: Add Action Plans to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_admin_add_to_fsc_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_add_to_fsc_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fe90092d41e059e3c11e3b440af143e7bf40d42c70533e60b938c0da5d5483a
description: To use action plans on supported records, add the Action Plans List Lightning component to Lightning record pages and any pages that you’ve customized or created.
products:
  - Manufacturing
release: "264"
---
# Add Action Plans to Record Pages

To use action plans on supported records, add the Action Plans List Lightning component to Lightning record pages and any pages that you’ve customized or created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Action Plans support Account, Campaign, Case, Contact, Contract, Financial Account, Lead, or Opportunity objects. You can also create action plan templates for custom objects with activities enabled.

Modify Lightning record pages based on any object that Action Plans supports. For example, in these pages in Financial Services Cloud:

- Client Record Page
- Banking Business Account Page
- Banking Business Contact Page
- Banking Household Page - One Column
- Banking Household Page - Two Column
- Banking Individual Page - One Column
- Banking Individual Page - Two Column

1. Clone the Lightning pages you want to modify, and find any clones of those pages.
2. For each page:
    1. Add a custom tab for the Action Plans List and name it Action Plans.
    2. In the component palette, select **Action Plan List** and drag it to where you want it on the page.
    3. Save the page.
3. Replace the default pages with your cloned and updated pages.

#### See Also

- [_Salesforce Help:_ Lightning Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_page_overview.htm&type=5&language=en_US)