---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3b987f202e1e95c07bb1b31f3141ca23b9d064429001b512c931778b4f2306e
title: Add Tableau View to a Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_add_tableaucloudview_crmdashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_add_tableaucloudview_crmdashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d47dc04868ef869d408061b6026bb9ce33868a7b0be3db74e8a543c4bdbd8ab
description: Compare and review Tableau and CRM Analytics data side by side in a CRM Analytics dashboard. Embed a published Tableau Cloud or Tableau Server view in a CRM Analytics dashboard to analyze your data without switching between two accounts. For example, keep tabs on your shipment trends from Tableau in the same CRM Analytics dashboard that you track sales orders.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add Tableau View to a Dashboard

Compare and review Tableau and CRM Analytics data side by side in a CRM Analytics dashboard. Embed a published Tableau Cloud or Tableau Server view in a CRM Analytics dashboard to analyze your data without switching between two accounts. For example, keep tabs on your shipment trends from Tableau in the same CRM Analytics dashboard that you track sales orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

To see a published Tableau view in a CRM Analytics dashboard, users must have access to both the Tableau view and the CRM Analytics app to which it’s published.

1. Open the dashboard that contains the sales order data.
2. To add the Tableau view, drop a component widget (![Component widget icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_component_widget.png)) onto the dashboard and click **Component**.
3. In the Select Component window, select the Tableau view from the Tableau Dashboard Components list.
    
    ![Adding published Tableau view to dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_tableau_view_component.jpg)
4. Save your dashboard and then preview it.
    
    ![Adding published Tableau view to dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_tableau_view_dashboard.jpg)

#### See Also

- [Embed Tableau Views into Salesforce](https://help.tableau.com/current/pro/desktop/en-us/embed_ex_lwc.html)