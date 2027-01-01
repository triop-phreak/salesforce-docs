---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45d391033080628531309ddcc1e33cb9bacf8eeaef87ad0d9cc447bd4397ea3f
title: Add Performance Metrics and Reports to Account and Contact Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_add_reports_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_add_reports_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b688817baf662d80c5fe887166d82a49afcb08725bbcae852348404425710673
description: Your sales managers can now view individual distributor and producer performance when you add performance reports to the account and contact record pages. You can add performance metrics only to the account record page.
products:
  - Financial Services
release: "264"
---
# Add Performance Metrics and Reports to Account and Contact Record Pages

Your sales managers can now view individual distributor and producer performance when you add performance reports to the account and contact record pages. You can add performance metrics only to the account record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Add performance reports to an account or contact record page.
    
    1. On the record page, from Setup, select **Edit Page**.
    2. Drag the Report Chart component to the page.
    3. Click anywhere on the component to select it.
    4. In the Properties pane, from the Report list, select the report that you want to add to the component.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
        
        Important The Report list includes reports for both the account and contact record pages. Select an appropriate report, depending on the record page you are on. For example, on the account record page, select Renewals by Policy Type (Account). On the contact record page, select Renewals by Policy Type (Contact).
    5. From the Filter By list, select **Account ID** or **Contact ID**, depending on the record page you are on.
    6. Repeat steps 1.b through 1.e to add more reports to the page.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)
    
    Tip The performance reports are based on these provided custom report types.
    
    - Accounts with Contacts and Business Licenses
    - Accounts with Contacts and Distributor Auth.
    - Accounts with Multiproducer Policies
    - Accounts with Multiproducer Policies and Claims
    - Contacts with Multiproducer Policies
    - Contacts with Multiproducer Policies and Claims
2. Add performance metrics to the account record page.
    1. Drag the Insurance Distributor Performance Metrics component to the page.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note This component is not available on the contact record page.
    2. Click anywhere on the component to select it.
    3. In the Properties pane, under Metrics, click **Select**.
    4. Select the metrics that you want to add to the component, and click **OK**.
        
        You can select up to six metrics.
    5. If you use the Producer Policy Assignment object to map both a single producer to a policy and multiple producers to a policy, select **Include policies with multiple producers**.
3. Save your changes.

#### See Also

- [Include Multi-Producer Policies in Metrics and Charts](https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_multiproducer_policies.htm&release=264.0.0&type=5 "Include policies with multiple producers in your calculations to ensure that metrics and charts show accurate policy and premium figures. By default, the policy-related metrics and charts include only the policies that are assigned to single producers.")
- [Manage Custom Report Types](https://help.salesforce.com/articleView?id=reports_manage_report_type.htm&type=5&language=en_US)