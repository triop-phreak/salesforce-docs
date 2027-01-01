---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 933d7bfdb4467020801cd309a7a225f43d1a9ffd1b006ea9508203286afa6dd6
title: Salesforce Order Management (OMS) Compatibility with Shopper Profile Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_salesforce_order_management_oms_compatibility_with_shopper_profile_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_salesforce_order_management_oms_compatibility_with_shopper_profile_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39d875ce5a456185812c080f5e5b52a1c323a75a6ff9c73029cd7f11ba1db224
description: B2C Commerce Shopper Profile Sync is compatible with Salesforce Order Management (OMS) by default. When you turn on both features, they work together to maintain a single source of truth for shopper identities.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Salesforce Order Management (OMS) Compatibility with Shopper Profile Sync

B2C Commerce Shopper Profile Sync is compatible with Salesforce Order Management (OMS) by default. When you turn on both features, they work together to maintain a single source of truth for shopper identities.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

- **Shared Duplication Rules:** Both Shopper Profile Sync and OMS use the same duplicate rules when creating person accounts in the Salesforce org. OMS logic prioritizes matching based on the explicit B2C Commerce identifiers (CommerceCustomerReference and CommerceOrganizationReference). If OMS doesn't find an exact match, it falls back to standard duplicate rules (such as matching by email or name). Both systems then consistently deduplicate against the same person account record.

## Turn On B2C Integration Data Matching Rules

For OMS to use your org's matching and duplicate rules when it identifies B2C Commerce shoppers during order ingestion, turn on the **B2C Integration Data Matching Rules** option in your connected Salesforce org. When this option is inactive, Order Management identifies an existing shopper by matching only the shopper's name or email address, which can result in duplicate person accounts.

To turn on this option, follow the steps in [Set Up Guest Shopper Duplicate Rules for Shopper Profile Sync with Salesforce Order Management](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync_som.htm&release=264.0.0&type=5 "The Shopper Profile Sync feature keeps all registered shoppers in sync between B2C Commerce and the connected Salesforce org. Use matching and duplicate rules in Salesforce to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note This option applies only when your org's matching rules and their associated person account duplicate rules are active. To set up these rules, see [Set Up Guest Shopper Duplicate Rules for Shopper Profile Sync with Salesforce Order Management](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync_som.htm&type=5&language=en_US).

## OMS Shopper Provisioning

During order ingestion, if a shopper doesn't exist in the Salesforce org, OMS provisions a new person account. As part of this provisioning, OMS automatically populates the necessary sync reference fields—customerId, realmId, and customerListId—which map directly to CommerceCustomerReference, CommerceOrganizationReference, and CommerceGroupReference. This process means that B2C Commerce can later recognize and sync shoppers that OMS creates through Change Data Capture (CDC) events.

After you turn on Shopper Profile Sync, all guest shoppers have the Commerce Group Reference (B2C Commerce customer list ID) and Commerce Organization Reference (B2C Commerce instance or realm ID) fields populated. The Commerce Customer Reference field is empty for guest shoppers, which distinguishes them from registered shoppers. Registered shoppers have all three fields populated.

## Permission Set Updates When Turning On Shopper Profile Sync

When you turn on Shopper Profile Sync in an org that has OMS turned on, Salesforce automatically grants Read/Write field-level security on the Order Management B2C Service permission set for these three Account fields:

- CommerceCustomerReference
- CommerceGroupReference
- CommerceOrganizationReference

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important

If your org uses a CI/CD pipeline to deploy permission sets from source control, those deployments can overwrite the automatic field-level security grants and prevent B2C Commerce from syncing shopper profiles with OMS. To prevent this problem, make sure that your source-controlled version of the Order Management B2C Service permission set includes Read/Write access to CommerceCustomerReference, CommerceGroupReference, and CommerceOrganizationReference.

#### See Also

- [Set Up Guest Shopper Duplicate Rules for Shopper Profile Sync with Salesforce Order Management](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync_som.htm&release=264.0.0&type=5 "The Shopper Profile Sync feature keeps all registered shoppers in sync between B2C Commerce and the connected Salesforce org. Use matching and duplicate rules in Salesforce to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records.")
- [Configure Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_shopper_profile_sync.htm&release=264.0.0&type=5 "Use Shopper Profile Sync to synchronize registered shoppers between B2C Commerce and your Salesforce org as person accounts.")