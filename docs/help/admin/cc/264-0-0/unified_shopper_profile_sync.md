---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae516844247ed9f20466624bd5bf06dde902667101c4379111e59f173ab754a3
title: Shopper Profile Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/unified_shopper_profile_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.unified_shopper_profile_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94ee0c14643c6a18ff2ac2cbbd77aa3b7749abfd7ed41e20773a49c1f8378cf7
description: Shopper Profile Sync connects your B2C Commerce shopper data with records in your Salesforce org. This integration automatically syncs registered shoppers as person accounts and provides a unified view of each customer across Commerce, Service, and other Salesforce apps.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Shopper Profile Sync

Shopper Profile Sync connects your B2C Commerce shopper data with records in your Salesforce org. This integration automatically syncs registered shoppers as person accounts and provides a unified view of each customer across Commerce, Service, and other Salesforce apps.

With bidirectional sync, profile updates to mapped attributes in either system appear in both. For example, a shopper updates their phone number on your storefront, or a service rep updates a loyalty number in Salesforce. Shopper Profile Sync doesn't sync [external profiles](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-public-client.html#user-with-external-profile) managed by third-party identity providers (IDPs). An external profile is distinct from the shopper profile that B2C Commerce creates for a shopper. For shoppers who authenticate with a third-party IDP, B2C Commerce creates a shopper profile, and Shopper Profile Sync syncs that profile. Synced data includes any custom fields you add and populate (for example, IDP-related information).

- **[Configure Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_shopper_profile_sync.htm&release=264.0.0&type=5)**  
    Use Shopper Profile Sync to synchronize registered shoppers between B2C Commerce and your Salesforce org as person accounts.
- **[Turn Off Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_turn_off_shopper_profile_sync.htm&release=264.0.0&type=5)**  
    Turn off Shopper Profile Sync to stop synchronizing shopper profile updates between B2C Commerce and your connected Salesforce org.
- **[Attribute Mappings for Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_attribute_mappings_for_shopper_profile_sync.htm&release=264.0.0&type=5)**  
    Attribute mappings define which shopper attributes sync between B2C Commerce and your Salesforce org.
- **[Set Up Person Account Duplicate Rules for Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync.htm&release=264.0.0&type=5)**  
    The Shopper Profile Sync feature keeps all registered shoppers in sync between B2C Commerce and the connected Salesforce org. Use matching and duplicate rules in Salesforce to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records.
- **[Set Up Guest Shopper Duplicate Rules for Shopper Profile Sync with Salesforce Order Management](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync_som.htm&release=264.0.0&type=5)**  
    The Shopper Profile Sync feature keeps all registered shoppers in sync between B2C Commerce and the connected Salesforce org. Use matching and duplicate rules in Salesforce to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records.
- **[Salesforce Order Management (OMS) Compatibility with Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_salesforce_order_management_oms_compatibility_with_shopper_profile_sync.htm&release=264.0.0&type=5)**  
    B2C Commerce Shopper Profile Sync is compatible with Salesforce Order Management (OMS) by default. When you turn on both features, they work together to maintain a single source of truth for shopper identities.
- **[Grant Admin Access to Shopper Profile Sync Fields](https://help.salesforce.com/s/articleView?id=cc.b2c_grant_admin_access_to_shopper_profile_sync_fields.htm&release=264.0.0&type=5)**  
    B2C Commerce Shopper Profile Sync writes to several system-controlled fields on person account and contact records. These fields aren't editable by administrators under normal conditions. To support migration, you can grant a temporary permission that lets an admin modify them.
- **[Troubleshoot Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshoot_shopper_profile_sync.htm&release=264.0.0&type=5)**  
    Use these troubleshooting steps to diagnose and resolve issues with B2C Commerce Shopper Profile Sync.