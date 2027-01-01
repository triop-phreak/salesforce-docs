---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c7a9cff04e71e31eeaee0ecdd60e1f52421aad124c5d5ace20edc67c626f401
title: Variables for Life Sciences Custom Scripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caf263a08f4b56797ca6172bce19a107e78ece56d983231237b70d1e0b44779f
description: Global variables in Life Sciences Customer Engagement custom scripts provide access to contextual information such as environment details, database interactions, current record data, and user information. Use these variables to develop dynamic, data-driven custom scripts.
products:
  - Life Sciences
release: "264"
---
# Variables for Life Sciences Custom Scripts

Global variables in Life Sciences Customer Engagement custom scripts provide access to contextual information such as environment details, database interactions, current record data, and user information. Use these variables to develop dynamic, data-driven custom scripts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- **[Environment Variable](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_variable_env.htm&release=264.0.0&type=5)**  
    The environment (env) variable manages environment settings. You can retrieve or create environment option values, get log information, and format labels for localization.
- **[Database Variable](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_variable_db.htm&release=264.0.0&type=5)**  
    The db object provides access to the database to query records. All db functions are executed synchronously on the Life Sciences Cloud mobile app and asynchronously on desktop. In order to query correctly, use await syntax.
- **[Record Variable](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_variable_record.htm&release=264.0.0&type=5)**  
    The record variable represents the current record in the context of the custom script. You can retrieve string, number, boolean, or date field values, and you can set values for fields on the current record.
- **[User Variable](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_variable_user.htm&release=264.0.0&type=5)**  
    The user variable represents the current user and provides methods to access and modify field values on the user record. You can retrieve string, number, boolean, or date field values, and you can set values for user record fields.