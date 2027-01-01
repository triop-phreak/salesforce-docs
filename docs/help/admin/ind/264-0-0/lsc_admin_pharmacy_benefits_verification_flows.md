---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b73441ddf4004b6ed2fad144685d4ddab11606bf8179961b287f213e898aa3d
title: Pharmacy Benefits Verification Flow Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cf9f61c42e6114f5a53e8fa03bfa603aa92d81cc5d185be7bfe4a1ca04d99c2
description: Pharmacy Benefits Verification ships a flow template that you must clone and activate to update the care benefit verify request status.
products:
  - Life Sciences
release: "264"
---
# Pharmacy Benefits Verification Flow Template

Pharmacy Benefits Verification ships a flow template that you must clone and activate to update the care benefit verify request status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

## Update Care Benefit Verify Request Status Flow Template

To update the request status to time out, you must clone and activate a new flow using Update Care Benefit Verify Request Status flow template. This flow updates the request status to time out if no response is received from MuleSoft within three hours of the Last Modified Date.