---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbcb1af13d5fdc85053e1239fae34ccb5d42f7f1b91e62eecc3af13a90a6673d
title: Set Up and Configure Account Manager Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_account_manager_targets_configure_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_configure_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2a0d5d02a5ac05f135203a7ed1875d81500ed89e928f845f8c17535693a9f6c
description: Set up Account Manager Targets in Manufacturing Cloud to help your organization track its growth plans. Enable Account Manager Targets in Setup. Assign the appropriate permission sets for Account Manager Targets to users. You can select the frequency of the time periods by which targets can be distributed and the hierarchy for assigning targets. In addition, you can specify the default price book used for distributing targets by product. Define these configurations using the Account Manager Targets page in Setup. You can also view the usage of data volume and limits defined for the Account Manager Periodic Target Distribution object in the Setup page.
products:
  - Manufacturing
release: "264"
---
# Set Up and Configure Account Manager Targets

Set up Account Manager Targets in Manufacturing Cloud to help your organization track its growth plans. Enable Account Manager Targets in Setup. Assign the appropriate permission sets for Account Manager Targets to users. You can select the frequency of the time periods by which targets can be distributed and the hierarchy for assigning targets. In addition, you can specify the default price book used for distributing targets by product. Define these configurations using the Account Manager Targets page in Setup. You can also view the usage of data volume and limits defined for the Account Manager Periodic Target Distribution object in the Setup page.

- **[Choose the Frequency for Distributing Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_distribution_frequency.htm&release=264.0.0&type=5)**  
    Select the frequency of the periods by which the account manager targets are distributed when an account manager distributes targets by period. The value of a target is automatically divided among all the periods with the selected frequency equally. Account managers can update the distributed target values in different periods.
- **[Choose Team Member Hierarchy for Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_heirarchy_type.htm&release=264.0.0&type=5)**  
    Select the team member hierarchy for account manager targets. The selected hierarchy determines the users that account manager can assign targets to.
- **[Specify the Default Price Book for Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_price_book.htm&release=264.0.0&type=5)**  
    Specify the default price book for the account manager targets that are distributed by product. The selected price book is populated by default in all the target distributions when account managers distribute a target by product. By selecting a default price book, account managers don’t need to manually select a price book for each target distribution. Account managers can replace the default price book with another one in a target distribution.
- **[Manage Measures for Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_custom_measures.htm&release=264.0.0&type=5)**  
    Manage the measures for the account manager target values by configuring the Measure field on the Account Manager Target object. Use the predefined Revenue measure or create customer measures. Create currency type measures, such as total order amount and total sales agreement amount. Or, create non-currency type measures, such as customer satisfaction and net promoter score. You can also rename, reorder, and delete measures.
- **[Account Manager Target Distribution Limits](https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_usage.htm&release=264.0.0&type=5)**  
    View the defined and used data volume limits of the Account Manager Periodic Target Distribution object in your Salesforce org.

#### See Also

- [Enable Features for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&release=264.0.0&type=5 "Turn on settings in Setup to enable Manufacturing Cloud features. To get started with certain features, you must set up some prerequisites and additional configurations.")
- [Permission Set Licenses for Internal Users in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_permission_set_licenses.htm&release=264.0.0&type=5 "Grant internal users access to the objects, workflows, and settings that are required to use the Manufacturing Cloud features. Admins must assign the appropriate combination of permission set licenses to a user based on the user’s role. Permission set licenses give users access to the features that aren’t included in their user licenses.")