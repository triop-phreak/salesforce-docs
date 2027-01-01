---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bfcd9f0106a2160e5c6aaf34165b580612e3a20686284328daf0a79d7b292cf
title: Emoji in Statement Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statement_emoji_formulas.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statement_emoji_formulas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84e02447c2fb95ddb32533cdec417777ee4b4f55bda444184115376615b392a4
description: You can incorporate emoji into formulas to emphasize sales numbers. For example, adding emoji next to ACVs helps you quickly see their status and measure sales team performance.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Emoji in Statement Formulas

You can incorporate emoji into formulas to emphasize sales numbers. For example, adding emoji next to ACVs helps you quickly see their status and measure sales team performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

You can copy emoji from online emoji libraries or your operating system's emoji library and paste them into your rules or display names. You can also use online emoji letter sites to change the font of your display names.

When using emoji in a rule, use the `concat` function to make it appear next to a datatype that is anything other than a string. The syntax for the `concat` function is `concat(list)`. To make items into a list, add square brackets around them. Changing the display format back to currency removes the emoji and displays numbers again.

![Emoji in a formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_emoji_formula.png)