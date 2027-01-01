---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29abf5af775f89058c015489e4e2ef3717d8c5e39f77d7024eb4e6a347bef008
title: Add Distributor Performance Dashboard and Metrics to a Home Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_add_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_add_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81350f7ec9f8e10e03fcfefbdb05ac5179506de5ce676d6f1f4dcc511ac3cb1b
description: Create a custom home page for your sales managers. Then add the distributor performance dashboard and distributor performance metrics to the page.
products:
  - Financial Services
release: "264"
---
# Add Distributor Performance Dashboard and Metrics to a Home Page

Create a custom home page for your sales managers. Then add the distributor performance dashboard and distributor performance metrics to the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Add the Distributor Performance Dashboard to the page.
    
    1. On the home page, from Setup, select **Edit Page**.
    2. Drag the Dashboard component to the page.
    3. Click anywhere on the component to select it.
    4. In the Properties pane, from the Dashboard list, select **Distributor Performance Dashboard**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note By default, your users view the dashboard as you. That is, they see data in the dashboard according to your access to data. You can change who your users view the dashboard as. For more information, see [Dynamic Dashboards: Choose Who People View a Dashboard as in Lightning Experience](https://help.salesforce.com/articleView?id=dashboards_view_as.htm&type=5&language=en_US).
2. Add the Insurance Distributor Performance Metrics component to the page.
    1. Drag the Insurance Distributor Performance Metrics component to the page.
    2. Click anywhere on the component to select it.
    3. In the Properties pane, under Metrics, click **Select**.
    4. Select the metrics that you want to add to the component, and click **OK**.
    5. If you use the Producer Policy Assignment object to map both a single producer to a policy and multiple producers to a policy, select **Include policies with multiple producers**.
3. Save your changes.

#### See Also

- [Include Multi-Producer Policies in Metrics and Charts](https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_multiproducer_policies.htm&release=264.0.0&type=5 "Include policies with multiple producers in your calculations to ensure that metrics and charts show accurate policy and premium figures. By default, the policy-related metrics and charts include only the policies that are assigned to single producers.")