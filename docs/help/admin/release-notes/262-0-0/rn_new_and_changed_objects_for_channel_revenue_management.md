---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5460275e048afa736e042636a3b0f5ad829dfc51276ee15aae102b00f5da918
title: Changed Objects for Channel Revenue Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_new_and_changed_objects_for_channel_revenue_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_new_and_changed_objects_for_channel_revenue_management.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 139872078c2392bff3f7ba028568fea80e898e7455e746d7f3d29fb24b0b3ddc
description: Do more with the updated Channel Revenue Management objects.
products:
  - Cross Cloud
release: "262"
---
# Changed Objects for Channel Revenue Management

Do more with the updated Channel Revenue Management objects.

## Changed Objects

Program Rebate Type Benefit

Use the new BenefitType field to specify the type of benefit tier

Rebate Program Accrual Period

Use the new AccrualCalculationDate field to specify the date on which accrual calculation is performed for the accrual period.

Rebate Program Member Accrual

Use the new ExternalReferenceNumber field to specify the reference number of a member accrual for use in a data processing engine definition.

Program Rebate Type Accrual

Use the new ExternalReferenceNumber field to specify the reference number of a program rebate type accrual for use in a data processing engine definition.

Rebate Program Member Payout

Use the new FinalPayoutAmount field to specify the final payout amount, including base calculations and all adjustments.

Rebate Program Member Payout

Use the new ExternalReferenceNumber field to specify the reference number of a member payout for use in a data processing engine definition.

Program Rebate Type

Use the new SourceMatchingField field to specify the criteria used to find the related rebate program member for a transaction journal record.