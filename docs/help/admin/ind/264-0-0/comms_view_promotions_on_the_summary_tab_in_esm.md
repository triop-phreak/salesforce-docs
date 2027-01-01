---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7281c222b36113219b64d515c06f7865079b581b4808e18840e7ca3e3f4cc46
title: View Promotions on the Summary Tab in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_view_promotions_on_the_summary_tab_in_esm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_view_promotions_on_the_summary_tab_in_esm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58e25792a0c99a87e6547ca6891718a10528cd88bb6b38b558c487754a103568
description: Manage promotions at the quote line item level. Learn how to apply promotions in the working cart and understand the difference between removing them individually or globally via the Summary tab.
products:
  - Communications
release: "264"
---
# View Promotions on the Summary Tab in Enterprise Sales Management (Managed Package)

Manage promotions at the quote line item level. Learn how to apply promotions in the working cart and understand the difference between removing them individually or globally via the Summary tab.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Enterprise Sales Management.</td></tr></tbody></table>

Standard user permissions that grant the ability to access the Enterprise Sales App and manage quotes are required.

Promotions apply at the quote line item level. You apply them to individual lines in the working cart, and the Summary tab shows the promotions on the quote. For information on how to add and apply promotions, see [Add and Assign Promotions in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_and_assign_promotions_in_enterprise_salesmanagement_56816.htm&release=264.0.0&type=5 "Add promotions to the promotions catalog and then assign promotions in your enterprise quote or enterprise order in the same way that you add other products. You can assign promotions to members or groups, or just add them to the quote or order without assigning them to members or groups.").

When the same promotion is on multiple lines, Summary shows one promotion entry for all of those lines. Removing that entry from Summary removes the promotion from every line that has it. To remove the promotion from one line only, select that quote line item in the working cart and remove the promotion there. The promotion stays on the remaining lines, and Summary then shows the promotion entry for those lines only.

1. In the **Pricing Controls** panel, click the **Promotions** tab.
2. Expand the **Applied Promotions** accordion to view promotions currently applied to the quote, including their status.
3. Promotions are read-only from this tab — your admin configures them by using the pricing rules.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_example.png)

Example

You apply a fiber promotion to lines for five locations. Summary shows one promotion entry for all five. Remove that entry from Summary to drop the promotion from every location. If one location doesn't qualify, remove the promotion from that line in the working cart. The other four keep it, and Summary then shows one entry for four lines.