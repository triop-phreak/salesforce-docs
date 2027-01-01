---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95d83e22e7e9b814dab4b27cd222432c461eaf42041b44db71ee4e7e41d2d66b
title: Deploy Distributor Performance Reports and Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_deploy_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_deploy_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9317e50e6826f13e0400664d966946fdc454d0ed3addc06abeb2e0cc51bbd34b
description: Deploy the provided reports and dashboard before you can add them to a home page or record page.
products:
  - Financial Services
release: "264"
---
# Deploy Distributor Performance Reports and Dashboard

Deploy the provided reports and dashboard before you can add them to a home page or record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Insurance Settings, and then select **Insurance Settings**.
2. Enable **Deploy Distributor Performance Reports and Dashboard**.
    
    ![Deploy Distribution Performance Reports and Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_deploy_reports.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important This option is available only if API access is enabled in your org.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note You can enable this option only if the Let Multiple Producers Work on the Same Policy option is already enabled. You can monitor the deployment progress on the Deployment Status page in Setup. You are also notified about the status via email. If the deployment fails, you can resolve the errors, and then try redeploying. After a successful deployment, you can’t disable this option.
    
    After a successful deployment, the reports are available in the Insurance Distributor Reports folder on the Reports tab in your org. The dashboard is available in the Insurance Distributor Dashboards folder on the Dashboards tab.

Before you add the dashboard or reports to a home page or record page, use enhanced folder sharing to share your dashboard and report folders.

#### See Also

- [Share a Lightning Report or Dashboard Folder](https://help.salesforce.com/s/articleView?id=analytics.rd_folders_share_enhanced.htm&type=5&language=en_US)