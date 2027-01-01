---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63d059fec030498ac0d9ebf82bbf2431bd171d901fc9f6f18374eca4fb2df8f9
title: Set Up Person Account Duplicate Rules for Shopper Profile Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d870b64ad7764dd9dd93c56026cd8c7b89c81958a0fbb99e10c95b35f7db3115
description: The Shopper Profile Sync feature keeps all registered shoppers in sync between B2C Commerce and the connected Salesforce org. Use matching and duplicate rules in Salesforce to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up Person Account Duplicate Rules for Shopper Profile Sync

The Shopper Profile Sync feature keeps all registered shoppers in sync between B2C Commerce and the connected Salesforce org. Use matching and duplicate rules in Salesforce to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Salesforce recommends creating a duplicate rule to make sure that Shopper Profile Sync properly handles person accounts that existed in your org before you turned on Shopper Profile Sync.

- **Registered Shopper Claims Existing Person Account Duplicate Rule**: Matches on Person Email. With this rule, a newly registered shopper claims an existing person account, and registration stamps the B2C Commerce customer references onto it.

Duplicate rules are optional. To make each shopper profile that syncs from B2C Commerce to your Salesforce org a separate person account, skip creating a duplicate rule and turn on the sync. Duplicate rules match B2C Commerce shopper profiles to existing person accounts created by other apps, such as Salesforce Order Management, Service Cloud, Sales Cloud, and Health Cloud. This matching preserves a unified profile of the shopper across all systems. If you use Salesforce Order Management, see [Set Up Guest Shopper Duplicate Rules for Shopper Profile Sync with Salesforce Order Management](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync_som.htm&type=5&language=en_US).

The matching rule surfaces candidate records, and then Shopper Profile Sync selects which record to use: an exact reference match first, otherwise the first record with blank reference fields.

You create the matching rule first, and then select it when you create the corresponding duplicate rule.

1. Log in to your [connected Salesforce org](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&language=en_US&type=5).
2. Go to **Setup** | **Data** | **Duplicate Management** | **Matching Rules**.
3. Click **New Rule**.
4. For **Object**, select **Person Account** and click **Next**.
5. Create the Registered Claims Guest matching rule.
    1. Enter a name. For example, Registered Claims Guest Matching Rule.
    2. Enter a description. For example, Email match to let a newly registered shopper claim an existing guest account within the same realm and customer list.
    3. For **Matching Criteria**, add **Email** (**Exact Match**, **Match Blank** = false).
    4. Click **Save**.
    5. Click **Activate**.
6. Go to **Data** | **Duplicate Management** | **Duplicate Rules**.
7. Click **New Rule** | **Person Account**.
8. Create the Registered Shopper Claims Guest Shopper Duplicate Rule.
    
    1. Enter a name. For example, Registered Shopper Claims Guest Shopper Duplicate Rule.
    2. Enter a description. For example, Duplicate rule for registered shopper to claim an existing person account.
    3. Under **Rule Details**, for **Record-level security**, select **Bypass sharing rules**.
    4. Set **Action On Create** to **Allow (no alert, report)**.
    5. Set **Action On Edit** to **Allow (no alert, no report)**.
    6. For **Matching Rules**, select the **Registered Claims Guest Matching Rule** that you created in step 5.
    7. Under **Conditions**, add Commerce Customer Reference NOT EQUAL TO null, Commerce Group Reference NOT EQUAL TO null, and Commerce Organization Reference NOT EQUAL TO null.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note For null, leave the **Value** field blank. Don't enter null, which makes the rule match the literal text "null" instead of a blank value.
    8. Click **Save**.
    9. Click **Activate**.
    
    ![Registered Shopper Claims Guest Shopper Duplicate Rule configuration in Salesforce Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_profile_sync_registered_claims_guest_duplicate_rule.png)

#### See Also

- [Customize Matching Rules in _Data Quality_](https://help.salesforce.com/s/articleView?id=sales.matching_rules_create.htm&type=5&language=en_US)