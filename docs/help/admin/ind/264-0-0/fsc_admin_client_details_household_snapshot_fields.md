---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: accc364925d6c511dc2d780536e23d670d89b874633b0b92cde6570e7d5ce5a8
title: Household Snapshot Default Fields Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_client_details_household_snapshot_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_client_details_household_snapshot_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 054ef5353fff780f13e78b8ed4f8c0028cfae7d0d525e8a33da12db4eedb3831
description: Before customizing Household Snapshot, review the fields that appear by default in each section for your org's data model.
products:
  - Financial Services
release: "264"
---
# Household Snapshot Default Fields Reference

Before customizing Household Snapshot, review the fields that appear by default in each section for your org's data model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

## Primary Member Details

The Primary Member Details section shows contact information for the primary member of the household. These fields appear by default for both the standard objects data model and the Financial Services Cloud Managed Package data model.

- Primary Member
- Primary Phone
- Primary Email

## Account Details

The Account Details section shows key financial and relationship information for the household account. The fields that appear by default depend on your org's data model.

This table lists the default fields for each data model.

  
| Section | Standard Objects Data Model | Financial Services Cloud Managed Package Data Model |
| --- | --- | --- |
| Primary Member Details | Primary Member, Primary Phone, Primary Email | Primary Member, Primary Phone, Primary Email |
| Account Details | Hidden until you select a field to be shown. | Assets Under Management (AUM), Last Interaction Date |