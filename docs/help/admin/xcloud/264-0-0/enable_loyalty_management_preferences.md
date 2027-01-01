---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcfbbdd5f06516a22c30fdc87ad2564286284e1f3d7c48ee6db9eaa562b1bf3f
title: Settings for Loyalty Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enable_loyalty_management_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enable_loyalty_management_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f49614b6405817d109248b821c963f39e59c6c558e0ae4093a7c3662f8a51e5f
description: You can set Loyalty Management to update non-qualifying points balance of members in real time. Turn on another setting to add template Data Processing Engine definitions to your org and use them to aggregate and expire members' fixed-expiration-model, non-qualifying points. Customer service representatives can engage your loyalty program members better with Loyalty Service Excellence.
products:
  - Loyalty Management
release: "264"
---
# Settings for Loyalty Processes

You can set Loyalty Management to update non-qualifying points balance of members in real time. Turn on another setting to add template Data Processing Engine definitions to your org and use them to aggregate and expire members' fixed-expiration-model, non-qualifying points. Customer service representatives can engage your loyalty program members better with Loyalty Service Excellence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

- **[Reduce Event Consumption with Efficient Transaction Journal Creation](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_transaction_journal_creation.htm&release=264.0.0&type=5)**  
    Reduce event consumption in Loyalty Management by creating transaction journals only when they're needed. Turn on Transaction Journal Optimization so eligible processes create transaction journals only when they perform a qualifying action or call a subprocess that creates one. The setting doesn't affect member functionality.
- **[Enable Real-Time Update of Non-Qualifying Points Balance](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_real_time_setting.htm&release=264.0.0&type=5)**  
    To update non-qualifying points balance of members in real time, turn on real-time balance update setting in your Salesforce org.
- **[Enable Real-Time Update of Qualifying Points Balance](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_real_time_qp_setting.htm&release=264.0.0&type=5)**  
    To update the qualifying points balance of members in real time, turn on the real-time balance update setting in your Salesforce org.
- **[Consolidation of Fixed-Type, Non-Qualifying Points for Expiration](https://help.salesforce.com/s/articleView?id=xcloud.consolidated_fixed_non_qualifying_points.htm&release=264.0.0&type=5)**  
    Automate the consolidation and expiry of fixed-type, non-qualifying points of members. You can consolidate members' points in the Loyalty Aggregated Point Expiration Ledger object in real time or in batches. By aggregating non-qualifying points in the Loyalty Aggregated Point Expiration Ledger object, you can decouple the points expiration process from the Loyalty Ledger records.
- **[Enable Automatic Calculation of Points Expiration Date for Canceled Redemptions](https://help.salesforce.com/s/articleView?id=xcloud.expiration_date_calculation_setting.htm&release=264.0.0&type=5)**  
    Enable a setting that automatically calculates the expiration date of fixed-type non-qualifying points that are credited back to members for canceled redemptions.
- **[Enable Automatic Generation of Voucher Codes](https://help.salesforce.com/s/articleView?id=xcloud.voucher_code_generation_setting.htm&release=264.0.0&type=5)**  
    Automate the process of generating unique codes for vouchers that are issued to members.
- **[Get Access to Loyalty Service Excellence](https://help.salesforce.com/s/articleView?id=xcloud.lse_enable_service_excellence_for_loyalty_program_member.htm&release=264.0.0&type=5)**  
    To access the service console, enable the Service Excellence for Loyalty Program Member setting for your org.
- **[Allow Members to Join and Leave Loyalty Program and Promotions from Experience Cloud Site](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_member_site_assess.htm&release=264.0.0&type=5)**  
    Give contacts, accounts, and person accounts in your company the permission to join or leave your loyalty program from the loyalty program’s Experience Cloud site. You can also give loyalty program members the permission to join or opt out of promotions from the Experience Cloud site.
- **[Enable Negative Point Balance for Non-Qualifying Currencies](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_negative_points_setting.htm&release=264.0.0&type=5)**  
    Enable currencies to accommodate negative points balance for members. Turn on the negative point balance setting in Salesforce. When you enable negative point balance, members can redeem points beyond their existing points balance.
- **[Enable Processes and Rules to Inherit Status in Target Orgs](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_rule_deployment_setting.htm&release=264.0.0&type=5)**  
    Deploy loyalty program processes and their rules in the same status as defined in the LoyaltyProgramSetup metadata type. This means that if a process and its rules are active in the source org, they are in active status in the target org. Transferring processes and rules between orgs in their original status reduces post-deployment effort.
- **[Enable Clubs](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_clubs_enable_clubs_setting.htm&release=264.0.0&type=5)**  
    Enable a setting to design and manage clubs for customers with similar interests and affinities. Create clubs that engage club members with personalized benefits and promotions.
- **[Automatically Transfer Points to a Member Group](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_transfer_points_groups_automatically.htm&release=264.0.0&type=5)**  
    Automate the process of transferring points from members to their associated membership groups in real-time when points are credited to them. The automation calculates and transfers points to each group based on the member’s contribution percentage for each group. This automation ensures that there is no duplication in the transfer of points.
- **[Track Member Progress in Engagement Trails](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_track_engagement_trails_using_ppu.htm&release=264.0.0&type=5)**  
    You can reduce your data storage requirements by using the Promotion Party Usage object to track members' progress towards achieving milestones for Engagement Trail promotions. The Promotion Party Usage object uses fewer records to store attributes compared to engagement attributes. When you enable this setting, the attributes for Engagement Trail promotions are automatically stored in Promotion Party Usage records JSON format. You can use the Member Engagement Trail API to retrieve the record details.