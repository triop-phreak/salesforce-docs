---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ff98f9811aa9d583a8d4acca2890a2258464b8d93cb26f120e395cf421fbfef
title: Recalculating Commission Statements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statements_recalculate.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statements_recalculate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ae67587eb720ff291481c84754698db5b901b7a85bee07e8818d7d1602c6300
description: After a data import or change in plans or commission logic, you can manually recalculate individual or all unfrozen statements to get accurate commission amounts.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Recalculating Commission Statements

After a data import or change in plans or commission logic, you can manually recalculate individual or all unfrozen statements to get accurate commission amounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

All unfrozen statements are recalculated overnight or according to the custom sync recalculation schedule. In some cases, such as after a data import or change in plans or commission logic, manually recalculate statements for an accurate commission amount. Recalculate individual statements or recalculate all statements simultaneously. To recalculate all unfrozen statements for all users for all periods, click the Global Sync icon. To resync any new data from a connector simultaneously, select **Sync Connectors & Recalculation**.

To help make this process more efficient, we suggest you freeze statements at the end of the period after the amounts have been reviewed or approved and are ready to be paid. Freezing makes sure that the system isn’t recalculating historical statements that don’t need to be recalculated.

Or, to specify the period, plan, or rep to recalculate, click **Calculate** in Designer. To recalculate a rep statement, navigate to the rep statement by clicking the rep name in the Commissions table and click the Recalculate icon. See [Admin View of a Rep Statement in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_admin.htm&release=264.0.0&type=5 "The admin's view of a rep's statement is very similar to what the rep sees. However, the admin's view includes functionalities not available to the rep.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note In Designer, all calculations execute on-demand in real time, so users can see immediate results. But Designer has limited processing time and larger or more complex calculations can result in a timeout error. Statements have different processing time limits, so to see quicker results for updated Designer calculations, you can try recalculating and refreshing a statement.