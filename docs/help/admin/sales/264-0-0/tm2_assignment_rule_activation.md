---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d8035dbcbc546b915cc9ba870dd19d37f78db674c7f53cea7a38a3b349b342f
title: Activating Assignment Rules and Applying Them to Descendant Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_assignment_rule_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_assignment_rule_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb25db27004b6bf606e1b95eeb7da5d9bc49ea052adae81828bc42bf3dc97bcb
description: The ability to apply an assignment rule to descendant territories is available at the territory level only. You can’t apply assignment rules to descendants at the territory model level. The only option you get is to apply a rule to descendant territories if you access the rule’s record from an individual territory.
products:
  - Sales Cloud
release: "264"
---
# Activating Assignment Rules and Applying Them to Descendant Territories

The ability to apply an assignment rule to descendant territories is available at the territory level only. You can’t apply assignment rules to descendants at the territory model level. The only option you get is to apply a rule to descendant territories if you access the rule’s record from an individual territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

With this restriction in mind, make sure that you create or edit a rule record from the appropriate place. Starting from the territory record gives you the most options. Make sure that you activate all assignment rules you want to use: inactive rules _do not_ affect assignments for associated territories or any descendant territories they have been applied to.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_example.png)

Example You have a territory model called US, and its hierarchy has two territories: Eastern States and Western States. The Eastern States territory has an assigned rule called Eastern States Accounts. If you open the record for the territory model, US, then click View Rules and from there click **Edit** to edit the Eastern States Accounts rule record, the final step lets you activate the rule.

If you start from the Eastern States territory record, then click **Edit** next to the Eastern States Accounts rule record, in addition to the step where you activate or deactivate the rule, you see another step that lets you apply the rule to the Eastern States territory’s descendants.