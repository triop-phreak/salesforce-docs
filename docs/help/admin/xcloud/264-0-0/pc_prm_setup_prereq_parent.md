---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0c85bcce76a2e7241f25c4b98843235d9091e13347d1b48b1992ce8e9900c66
title: Partner Connect Setup Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_prm_setup_prereq_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_setup_prereq_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74b5863be35109e337791980ce4df56699bfa31d822091d6d3ac4f799a4477fd
description: Vendors and partners must work together to complete several prerequisites before beginning Partner Connect setup in Salesforce.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Partner Connect Setup Prerequisites

Vendors and partners must work together to complete several prerequisites before beginning Partner Connect setup in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions in Agentforce for Sales with Partner Ecosystem Management - Members, Partner Ecosystem Management - Login and <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>. Partners aren’t required to purchase any licenses to use Partner Connect.</td></tr></tbody></table>

- **[Planning for Object and Field Integration](https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_prereq_mapping_plan.htm&release=264.0.0&type=5)**  
    To avoid revisiting the Partner Connect setup, we recommend that vendors and partners agree on a clear plan to integrate objects and fields across Salesforce orgs. Vendor admins kick off planning by creating a list of the items that they want to integrate into the partner’s org. Sometimes admins from either org need to customize their Lead or Opportunity objects to integrate records smoothly.
- **[Verifying Object, Field, and Record Access for Partner Users](https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_verify_partner_access.htm&release=264.0.0&type=5)**  
    For partner users to export records, partners must have permission to access the record from the vendor’s Experience Cloud partner site. Before you begin Partner Connect setup, we recommend that vendor admins check that partner users have the level of access that the vendor wants.