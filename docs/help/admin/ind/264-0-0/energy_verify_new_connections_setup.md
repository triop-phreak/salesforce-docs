---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5776e6e547c0967374e3e6c0d17cc79ac6e87a622e6232b0c0840f848bf107f5
title: Validate the New Connections Setup in Salesforce UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_verify_new_connections_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_verify_new_connections_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9434053b5fd72d81f36bfbe2ed8a139d39ebcaece5b42b2e607a5df60f59ffd8
description: Log in as a Salesforce admin and confirm the org preference, New Connection Manager profile, and SLA policy in Setup.
products:
  - Energy and Utilities
release: "264"
---
# Validate the New Connections Setup in Salesforce UI

Log in as a Salesforce admin and confirm the org preference, New Connection Manager profile, and SLA policy in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions with Energy &amp; Utilities - Growth</td></tr></tbody></table>

1. Org preference
    1. From Setup, in the Quick Find box, enter Energy & Utilities, and then select **Energy & Utilities Settings**.
    2. Confirm that the **Individual Application Milestone Enablement** toggle is turned on.
2. Profile
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Confirm that a **New Connection Manager** profile exists.
3. SLA policy
    1. From Setup, in the Quick Find box, enter SLA Policies, and then select **SLA Policies**, if you ran Simplified SLA setup, or **Entitlement Process** otherwise.
    2. Start a new SLA Policy or Entitlement Process and confirm that the **Individual Application** policy type appears in the dropdown menu.