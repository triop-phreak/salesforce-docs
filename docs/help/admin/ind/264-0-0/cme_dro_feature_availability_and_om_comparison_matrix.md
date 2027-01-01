---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d8f083cc4a5e1fc3fa4e504ded7491e1edfc2910c50aad0fad920aa30461019
title: CME-DRO Feature Availability and OM Comparison matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cme_dro_feature_availability_and_om_comparison_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cme_dro_feature_availability_and_om_comparison_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dfcda62268f6860b3814a3360c1f3bf0015f2d58dac402e03333a90fa242e9a
description: The CME - DRO Interoperability feature is available for these features, according to the Order Management Standards.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CME-DRO Feature Availability and OM Comparison matrix

The CME - DRO Interoperability feature is available for these features, according to the Order Management Standards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note The CME - DRO doesn't support the conditions based on specific, absolute Date, or DateTime values (whether using standard Fields or Dynamic Attributes). Avoid using multiselect fields or Dynamic Attributes in conditions, as they can cause unpredictable behavior and inconsistent results.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="DRO and OM Feature Comparison Matrix"><caption>DRO and OM Feature Comparison Matrix</caption> <colgroup><col style="width:18.181818181818183%"> <col style="width:23.454545454545457%"> <col style="width:18.363636363636363%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CME with Order Management</td><td class="slds-cell-wrap" style="vertical-align:top;">CME with Order Management Plus</td><td class="slds-cell-wrap" style="vertical-align:top;">CME with DRO</td><td class="slds-cell-wrap" style="vertical-align:top;">Transaction Management (RCA) With DRO</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Relies On</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-level Decomposition</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Quantity Computation Method</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Scopes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Product class-based Product Fulfillment Scenarios</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>