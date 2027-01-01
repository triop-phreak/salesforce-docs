---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70ece332f9da2a089446d59d10a1e9a3c887305d1ba22547019b17fc1f20cfca
title: Trade Calendar and Account Plan Views
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/trade_cal_acct_plan_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.trade_cal_acct_plan_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37439563a251d2632120cdf7392279fb883dcb2baee3a367fa177167fa26016b
description: Configure which promotion phases appear in the trade calendar and account plan views for each sales organization, and set product selection options such as static or dynamic products per sales org.
products:
  - Consumer Goods
release: "264"
---
# Trade Calendar and Account Plan Views

Configure which promotion phases appear in the trade calendar and account plan views for each sales organization, and set product selection options such as static or dynamic products per sales org.

### Required Editions

Improve the user experience for your key account managers by showing the promotion phases in the trade calendar and account plan views that are relevant to their sales organization.

Meet distinct market demands and business objectives by setting the product selection options for each sales organization.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

## Considerations and Limitations

When customizing the trade calendar and account plan views, be aware of these considerations and limitations.

- Configuration changes don't update existing views for users in a sales organization. This discrepancy can cause the phases shown in the filter dropdown to differ from the phases used to show data. Set up this configuration before creating views. If you change the configuration, update the existing views manually.
- To avoid inconsistencies, maintain independent views for each sales organization. Because views are sales organization agnostic, avoid using the same view when switching between sales organizations.
- The feature is supported only in SmartUI version 2.0.
- To show the new fields after you upgrade the package, add them to the page layout.
- If you can't see the latest configuration updates in the trade calendar and account plan views, clear your browser's cache. If you still don't see the updates, log out and then log in to the org again.
- In the account plan view, you can select up to 15 promotion types in the filter. Salesforce doesn't enforce this limit in the trade calendar. A separate limit of 15 applies to promotion phases. If you select more than 15 phases, Salesforce rejects the selections in the account plan and the trade calendar.
- Platform business logic doesn't include guardrails or checks to prevent incorrect values from being stored via API changes.

**Promotion Phases for a Sales Organisation**

- The Promotion Phases global value set determines the values that a Salesforce admin can select in the Promotion Phases field of your sales organization's Trade Calendar Settings. Salesforce uses this value set only to control the field's available options. Salesforce doesn't use this value set to find promotions. However, the values that you select in the Promotion Phases field act as the allowlist that determines which promotion phases appear, and therefore which promotions Salesforce shows, in the Trade Calendar and Account Plan.
- The full list of phases that can appear in the Phase filter comes from the active values of the promotion's Phase field. The Available Promotion Phases field in the Trade Calendar Settings section on your sales organization page restricts that list to a smaller allowlist. Your Salesforce admin configures this field on the sales organization record. When this field contains values, the Phase filter dropdown in the Trade Calendar or Account Plan shows only those phases. When this field is empty, the dropdown shows all active values. When Salesforce shows promotions, it compares your selected phases against the allowlist and applies these rules:
    - No phases selected: Salesforce finds promotions for all allowlisted phases.
    - Some phases selected: Salesforce shows promotions only for phases common to your selections and the allowlist.
    - No overlap with the allowlist: Salesforce automatically shows promotions for all allowlisted phases.
- Your selection is the phases you pick in the Trade Calendar or Account Plan. You can only pick from the phases that are left after the earlier steps. If you don't pick any phases, Salesforce doesn't hide all promotions. Instead, it shows promotions for all the phases available to you.
- When you switch to a different sales organization, the trade calendar and account plan views automatically apply the Promotion Phases settings for your new organization.
- Salesforce always excludes the Preparation, Canceled, and Rejected phases from the Phase filter, regardless of your Promotion Phases configuration. If you leave the Promotion Phases field blank, all other active values from the promotion's Phase field appear in the dropdown list.
- When you create a view, Salesforce pre-populates the Phase filter with the default phases: Planning, Committed, and For Approval. The filter shows no selected phases only when you manually clear all selections.
- When you load an existing saved view:
    - With configured Promotion Phases: Salesforce drops any saved phases that are missing from your organization's current configuration. The view shows promotions only for the overlapping configured phases. For example, if your allowlist permits Committed but not Modeling, a saved view containing both phases shows only committed promotions.
    - With no configured Promotion Phases: Salesforce uses your saved selections unchanged.
- A user is assigned to one sales organization at a time.
- By default, new fields are empty for existing records. If the field is empty, the existing behavior applies.

**Products for a Sales Organization**

- The Product Definition Policy field is on the sales organization sObject. You can configure different values for different sales organizations.
- To display both static and dynamic products in the trade calendar and account plan views, leave the Product Definition Policy field empty or select both values.
- If you select **Dynamic** in the Product Definition Policy field in the sales organization's Trade Calendar Settings, **Add Fixed Products** is disabled. The Manage Products window shows only dynamic products. Conversely, if you select **Static**, the Manage Products window shows only fixed products.
- Configuration changes update only the UI and not the existing views for users in a sales organization.
- After you upgrade to Spring '26, add the Product Definition Policy field to the page layout of the Sales Organisation object to see it in the Sales org. The field is empty by default.

## Dynamic Product Filter Controls

**Dynamic Product Filter Controls** is in **Trade Calendar Settings**, under **Product Definition Policy**. This setting applies to **Trade Calendar** and **Account Plan**. It determines whether the include and exclude checkboxes appear in the dynamic product filter.

To keep the checkboxes visible, set **Dynamic Product Filter Controls** to **Enabled**, or leave it blank. Deselect a checkbox to exclude a matched product. Select the checkbox again to re-add that product.

To remove the checkboxes from the filter when **Product Definition Policy** includes **Dynamic**, set **Dynamic Product Filter Controls** to **Disabled**. If the **Product Definition Policy** is blank, it also includes dynamic products, so **Disabled** removes the checkboxes. Previously excluded products remain excluded. Save the sales organization and refresh your browser before opening **Manage Products**. Checkboxes in the **Add Fixed Products** window remain available.

A promotion uses the **Dynamic Product Filter Controls** setting from its promotion template, including promotions opened from **Trade Calendar**.

- **[Configure Trade Calendar and Account Plan Views](https://help.salesforce.com/s/articleView?id=ind.tpm_configure_trade_calendar_acct_plan_views.htm&release=264.0.0&type=5)**  
    For each sales organisation, show relevant promotion phases and product selection options in the trade calendar and account plan views.