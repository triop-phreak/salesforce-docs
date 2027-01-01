---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e85fb0787960f52dd3ebcf99810cbb0bf83ace0bdeaf9a7734b243abdb182d7
title: Run Pricing Promotions for Global Audiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_run_pricing_promotions_for_global_audiences.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_run_pricing_promotions_for_global_audiences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bba1e963e2ce55c5cbe3d223e1d62f57581c6d2bbc9a5ac7f411a23de52e4312
description: If your promotions are translated in different languages, Get Eligible API and Promotion Evaluation and Execution API show the promotional details in the translated languages. The promotion’s display language depends on the default language of the user who runs the API.
products:
  - Marketing
release: "264"
---
# Run Pricing Promotions for Global Audiences

If your promotions are translated in different languages, Get Eligible API and Promotion Evaluation and Execution API show the promotional details in the translated languages. The promotion’s display language depends on the default language of the user who runs the API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

 
| Business Scenario | How to Achieve It |
| --- | --- |
| Show translated promotions on external sites | The language selected in Salesforce for the integration user who runs the API must be the same as the language in which you want to show promotions on the external site. |
| Show translated promotions on Experience Cloud sites | The promotions are shown in the language selected in Salesforce for the logged-in user. |

If promotions aren’t translated in the user’s selected language, promotions are shown in the language in which they were created. This display applies to both integration and Experience Cloud users.