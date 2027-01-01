---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15911090bd4c1ddb16de87f7b1ee645328af43c5adbda5e38bfa2dd9c4422a5c
title: Set Up Maintenance Work Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_setup_advanced_maintenance_recurrence.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_setup_advanced_maintenance_recurrence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0ac4cc64de127ed72d51375cfb57ce0df4c9a8cc9f3361724f063a6e416d988
description: For Salesforce orgs created before the Spring ’21 (230) release, setup is required to take full advantage of Field Service maintenance work rules.
products:
  - Field Service
release: "264"
---
# Set Up Maintenance Work Rules

For Salesforce orgs created before the Spring ’21 (230) release, setup is required to take full advantage of Field Service maintenance work rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- In permission sets or profiles,
    - enable the Maintenance Work Rule tab.
    - enable Field Level Security on Maintenance Plan and Maintenance Asset fields on the Maintenance Work Rule for profiles.
- Add the Maintenance Work Rule related list to the maintenance plan and maintenance assets page layout.
- On the Maintenance Work Rule page layout, click **Maintenance Asset** properties in the **Maintenance Work Rule Detail** section and uncheck **Required** in the Field Properties for Maintenance Asset.