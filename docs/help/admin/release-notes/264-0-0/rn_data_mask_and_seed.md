---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef2690e551064ded9664d6a3ef0d3684257c83e8154401a1ef0925ebb6a38412
title: Data Mask & Seed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_data_mask_and_seed.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50ab181911af2fef2ae3de4cdd7ac5e5d31293ed44936cda4df20732e950b3fe
description: Secure your sandbox data by using Salesforce's Data Mask & Seed. Admins and dev teams can define masking policies and use them to mask sensitive sandbox data. Sensitive sandbox data includes information such as proprietary, restricted, government-regulated, and personally identifiable information (PII).
products:
  - Cross Cloud
release: "264"
---
# Data Mask & Seed

Secure your sandbox data by using Salesforce's Data Mask & Seed. Admins and dev teams can define masking policies and use them to mask sensitive sandbox data. Sensitive sandbox data includes information such as proprietary, restricted, government-regulated, and personally identifiable information (PII).

Data Mask & Seed is a native Salesforce app and not a managed package. Being a native app, it requires no installation and the Salesforce Platform automatically applies all necessary updates.

The listed features are Generally Available in this latest release of Data Mask & Seed:

- [Mask More Types of User](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_mask_additional_user_types.htm&release=264.0.0&type=5 "Expand User object masking to two more user types. Data Mask & Seed currently supports PowerCustomerSuccess, CustomerSuccess, and CspLitePortal user types for User object masking. With this release, Data Mask & Seed also supports masking the User object for these user types: PowerPartner and Partner.")
- [View the Actual Mask With Field Value in Masking Policies](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_view_mask_with_value.htm&release=264.0.0&type=5 "When you view or edit a masking policy, Data Mask & Seed shows the actual configured value in the Mask With field for the Date, Date Range, Number Range, Currency, Percent, Geolocation Range, Pattern, and Custom Library Mask With options. Previously, the Mask With field displayed only the selected option name.")
- [Reset All Mask With Field Options to Skip at Once](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_skip_all_button.htm&release=264.0.0&type=5 "When editing a masking policy, Data Mask & Seed provides the Skip All button in the Policy page. With each policy object that you edit, you can reset the Mask With option to Skip for all of the object's fields in one action—including fields not currently in view. The Skip All button is located at the top right of the central area of the Policy page, between the Remove Object and Add Filters buttons.")
- [Detect PII Proactively in Your Masking Policies](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_pii_detection.htm&release=264.0.0&type=5 "When configuring masking policies, Data Mask & Seed evaluates each object field's Sensitivity value—in addition to its Categories value—to proactively detect personally identifiable information (PII). Data Mask & Seed identifies object fields assigned a non-public Sensitivity level, such as Internal, Confidential, or Restricted, and automatically assigns the appropriate masking option for each field. The Sensitivity column in the Data Mask & Seed UI shows each field's assigned sensitivity value when you view or edit a policy object.")
- [Mask with Locale-Specific Data](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_locale.htm&release=264.0.0&type=5 "Define a locale for each masking policy, and Data Mask & Seed generates masked data in the alphabet, language, and format of that locale.")
- [View Object Field API Names Directly in Masking Policies](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_policy_ux.htm&release=264.0.0&type=5 "When you view or edit a masking policy, Data Mask & Seed displays each object field's unique API name instead of its label. An associated tooltip shows both the field's API name and label for easy reference.")

- **[Mask More Types of User](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_mask_additional_user_types.htm&release=264.0.0&type=5)**  
    Expand User object masking to two more user types. Data Mask & Seed currently supports PowerCustomerSuccess, CustomerSuccess, and CspLitePortal user types for User object masking. With this release, Data Mask & Seed also supports masking the User object for these user types: PowerPartner and Partner.
- **[View the Actual Mask With Field Value in Masking Policies](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_view_mask_with_value.htm&release=264.0.0&type=5)**  
    When you view or edit a masking policy, Data Mask & Seed shows the actual configured value in the **Mask With** field for the **Date**, **Date Range**, **Number Range**, **Currency**, **Percent**, **Geolocation Range**, **Pattern**, and **Custom Library** Mask With options. Previously, the **Mask With** field displayed only the selected option name.
- **[Reset All Mask With Field Options to Skip at Once](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_skip_all_button.htm&release=264.0.0&type=5)**  
    When editing a masking policy, Data Mask & Seed provides the **Skip All** button in the Policy page. With each policy object that you edit, you can reset the Mask With option to **Skip** for all of the object's fields in one action—including fields not currently in view. The **Skip All** button is located at the top right of the central area of the Policy page, between the **Remove Object** and **Add Filters** buttons.
- **[Detect PII Proactively in Your Masking Policies](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_pii_detection.htm&release=264.0.0&type=5)**  
    When configuring masking policies, Data Mask & Seed evaluates each object field's Sensitivity value—in addition to its Categories value—to proactively detect personally identifiable information (PII). Data Mask & Seed identifies object fields assigned a non-public Sensitivity level, such as Internal, Confidential, or Restricted, and automatically assigns the appropriate masking option for each field. The Sensitivity column in the Data Mask & Seed UI shows each field's assigned sensitivity value when you view or edit a policy object.
- **[Mask with Locale-Specific Data](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_locale.htm&release=264.0.0&type=5)**  
    Define a locale for each masking policy, and Data Mask & Seed generates masked data in the alphabet, language, and format of that locale.
- **[View Object Field API Names Directly in Masking Policies](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_policy_ux.htm&release=264.0.0&type=5)**  
    When you view or edit a masking policy, Data Mask & Seed displays each object field's unique API name instead of its label. An associated tooltip shows both the field's API name and label for easy reference.

#### See Also

- [_Salesforce Help_: Protect Sensitive Data with Data Mask and Seed](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed.htm&type=5&language=en_US)