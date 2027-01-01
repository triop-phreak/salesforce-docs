---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa67f85484f88afca0eb597f905a2bcf1f83af8b677682d6416d8b5c5ecab3b7
title: Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_loyalty_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_management.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eb48b8d9ad3e9554f77d0d05a35b6003daf0f85a527fc80bfc7f5157e0c4e89
description: Trace the source of redeemed points for activity-based currencies to track liabilities across partners and promotions. Specify which activities extend point expiration dates. Give your customers more flexibility by extending expiration dates and reinstating points. Manage and organize promotions budgets. Set up pricing procedures for promotion evaluation easily by using Salesforce Go. Optimize your promotion strategy by requiring customer enrollment and limiting eligibility.
products:
  - Cross Cloud
release: "262"
---
# Loyalty Management

Trace the source of redeemed points for activity-based currencies to track liabilities across partners and promotions. Specify which activities extend point expiration dates. Give your customers more flexibility by extending expiration dates and reinstating points. Manage and organize promotions budgets. Set up pricing procedures for promotion evaluation easily by using Salesforce Go. Optimize your promotion strategy by requiring customer enrollment and limiting eligibility.

- **[Loyalty Management Features Released by Month](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_monthly_releases.htm&release=262.0.0&type=5)**  
    Loyalty Management features and changes are released as often as monthly, so check back again soon for the latest updates.
- **[Trace Points and Create Subtypes for Activity-Based Currencies](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_trace_points_activity_based_expiration.htm&release=262.0.0&type=5)**  
    Identify accrual transactions that act as the source of points consumed during redemptions for currencies with the activity-based expiration model. By linking these transactions, you can track liability across various promotions and partners. You can also create currency subtypes to control which points are accrued or redeemed. Previously, you were able to trace points and create subcurrencies only for currencies with the fixed-duration expiration model.
- **[Find and Understand Traceability Settings Easily with Updated Labels](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_updated_labels.htm&release=262.0.0&type=5)**  
    To improve discoverability and better align with the latest Loyalty Management capabilities, traceability setting names and descriptions have been updated.
- **[Define Eligible Activities to Extend Activity-Based Points Validity](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_eligible_activities_extend_currency_validity.htm&release=262.0.0&type=5)**  
    Specify the eligible activities that extend the point validity of activity-based, redeemable currencies by using journal types and subtypes. For example, extend members’ activity dates when there are transactions only with the Accrual type and the Purchase subtype. The Data Processing Engine definition, Identify and Update Activity Dates for Loyalty Program Members, uses these records to calculate and update members' point expiration dates.
- **[Provide Members More Time to Use Activity-Based Points](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_provide_more_time_to_use_points.htm&release=262.0.0&type=5)**  
    Provide members more flexibility by adding a grace period to their point expiration dates, or by exempting points from expiration. Define reinstatement windows so your customer service representatives can easily reinstate points that expired within a time frame. Define different grace periods and reinstatement windows based on currency type and tier.
- **[Validate Loyalty Program Data Integrity](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_validate_program_data_integrity.htm&release=262.0.0&type=5)**  
    Identify discrepancies in your imported data by running prebuilt Data Processing Engine definitions. Use the definitions to validate member point balances and loyalty ledger traceability records for redeemable points with a fixed-duration expiry model.
- **[Control Tier Expiration with Custom Dates and Formulas](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_control_tier_expiration_custom_dates_formulas.htm&release=262.0.0&type=5)**  
    To reward achievements such as joining a partner program, you can now upgrade members to higher tiers for a specific duration. When using the Change Member Tier process template or the Change Tier invocable action, loyalty program managers and admins can manually set an expiration date or use a formula to calculate one dynamically.
- **[Speed Up Google Wallet Integration by Using the Android SDK Sample App](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_google_wallet_enhanced_sample_app.htm&release=262.0.0&type=5)**  
    Use the updated reference app in the Android mobile SDK to quickly deploy Google Wallet functionality for your loyalty program. From the My Profile page of the app, members can now link their membership cards to their Google Wallet accounts by using the Add to Google Wallet button. After linking, the app automatically syncs vouchers associated with the membership cards to their Google Wallet accounts.
- **[Monitor Loyalty Program Performance Using Tableau Next Dashboards](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_tableau_next_program_performance_dashboard.htm&release=262.0.0&type=5)**  
    Provide your loyalty program managers with actionable insights to help them increase memberships and improve program processes. Program managers can now track critical metrics, such as point balances and revenue, by using the Tableau Next agentic analytics solution. While these capabilities were previously available in CRM Analytics, they are now delivered through Tableau Next to improve scalability and provide expanded functionality.
- **[Track Loyalty Points with Improved Precision](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_track_points_with_improved_precision.htm&release=262.0.0&type=5)**  
    Loyalty Management now shows points rounded half up to four decimal places in Salesforce UI fields and rule actions. This change reduces cumulative rounding discrepancies to provide the high precision required by industries such as retail and financial services. The enhanced precision is also beneficial for programs supporting multiple currencies and complex point conversions. The actual stored values remain unchanged, and underlying calculations aren’t affected.
- **[Track Loyalty Promotion Effectiveness with Interactive Tableau Next Dashboards](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_track_promotion_effectiveness.htm&release=262.0.0&type=5)**  
    Evaluate promotion effectiveness, member participation, and financial liabilities by using the new in-app and embedded Tableau Next dashboards. While these dashboards were previously available in CRM Analytics, they are now delivered through Tableau Next to improve scalability and provide expanded functionality.
- **[New and Changed Objects in Loyalty Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_new_and_changed_objects.htm&release=262.0.0&type=5)**  
    Do more with the new and updated Loyalty Management objects.
- **[Global Promotions Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm.htm&release=262.0.0&type=5)**  
    Manage and organize promotions budgets and reconcile them with actual spend. Use the new limits framework to easily handle high-concurrency periods. Optimize your promotion strategy by mandating customer enrollment. Automate pricing procedure creation for promotion evaluation by using Salesforce Go.
- **[New and Changed Connect REST APIs in Loyalty Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_connect_api_resources.htm&release=262.0.0&type=5)**  
    Learn more about the new and changed resources available with Loyalty Management and Global Promotions Management.
- **[New and Changed Invocable Actions in Loyalty Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_management_new_changed_invocable_actions.htm&release=262.0.0&type=5)**  
    Use the new and updated invocable actions in Loyalty Management.