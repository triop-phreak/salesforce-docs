---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e167cd4e890455c9d523c9a0390fe270ef3668fabb89b692e8d555cd782a969
title: Apply Security Predicates to Your Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_ed_apply_predicates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_ed_apply_predicates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 789d99789c2c280a830148d826c6f394d6df0391358b900f9e585e6aa51e18ac
description: If you want to restrict users’ access to data based on their hierarchical role or Manager Id, apply security predicates to the relevant datasets.
products:
  - Financial Services
release: "264"
---
# Apply Security Predicates to Your Datasets

If you want to restrict users’ access to data based on their hierarchical role or Manager Id, apply security predicates to the relevant datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have <span>Financial Services Cloud</span> for Insurance enabled.</td></tr></tbody></table>

1. In CRM Analytics Studio, click ![Gear Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/analytics_gear_icon.png) and select **Data Manager**.
2. Select **Data**.
3. Under Datasets, look for the dataset you want to apply predicates to, and click ![Dropdown Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/analytics_dropdown_icon.png).
4. Select **Edit Dataset**.
5. Under Security Predicate, click ![Edit Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_analytics_edit_icon.png)
6. In the text box, enter either of these strings:
    - To apply User Role Hierarchy to the dataset, enter
        
        ```
        'OwnerId' == "$User.Id" || 'Owner.Role.Roles' == "$User.UserRoleId"
        ```
    - To apply User Manager Hierarchy to the dataset, enter
        
        ```
        'Owner.Managers' == "$User.Id"
        ```

If you want to retrain the predictive scoring model, remove the security predicates, update your story, and deploy your new model. If you retrain your model without removing the security predicates, the model is trained only with the data the user can access.