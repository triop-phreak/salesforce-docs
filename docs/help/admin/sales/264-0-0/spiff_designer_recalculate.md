---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc939bf90846608ef0a3a7c61021796e5878891dd54db3cd6d8e9319c8792e40
title: Recalculating Statements in Salesforce Spiff Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_designer_recalculate.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_designer_recalculate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2be5fc569f27f89e2177d26ca2c51c8f4f33667c330239cd696f720ac1514ee7
description: To decrease the time required to recalculate statements in bulk in Salesforce Spiff, you can recalculate statements in Designer and specify the periods, plans, teams, and rep to recalculate.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Recalculating Statements in Salesforce Spiff Designer

To decrease the time required to recalculate statements in bulk in Salesforce Spiff, you can recalculate statements in Designer and specify the periods, plans, teams, and rep to recalculate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

Spiff automatically recalculates all unfrozen statements every night. However, maybe you want to recalculate statements in bulk immediately, such as when you make a change to the commission plan.

To start a bulk recalculation in Designer, click the **Calculate** button.

From the dropdown menus, select periods, plans, teams, and reps. The default setting, no selection, results in unfrozen statements from all periods, plans, teams, and reps.

Designer shows the calculation progress. Don't refresh your browser during this process or trigger another statement calculation from another browser window. If there's a delay, Designer shows a Pending status.

If you calculate a statement or group of statements that have errors, review the error messages and locate the specific formula or formulas with the errors. If you prefer to download a .csv file with the errors, clicking the export icon.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note In Designer, all calculations execute on-demand in real time, so users can see immediate results. But Designer has limited processing time and larger or more complex calculations can result in a timeout error. Statements have different processing time limits, so to see quicker results for updated Designer calculations, you can try recalculating and refreshing a statement.