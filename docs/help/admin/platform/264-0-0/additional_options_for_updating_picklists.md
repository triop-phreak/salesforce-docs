---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29debdd91498709e08dc1daf9af858d6f9d130032b0d3a5d993428a25f225599
title: Remove a Picklist Value
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/additional_options_for_updating_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.additional_options_for_updating_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71d2807e8c979b40ef6ffa58bc3732ed14d3c551b980f50b9ecd09984e3d2a23
description: Remove or replace custom picklist values to update the records that have the picklist field.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Remove a Picklist Value

Remove or replace custom picklist values to update the records that have the picklist field.

You have several ways to remove existing picklist field values. For picklist values that are part of a global picklist value set, the steps are a little different. When you remove a picklist value, you can also replace the value in records with another value. For more information on replacing an existing value, see [Replace a Picklist Value](https://help.salesforce.com/s/articleView?id=platform.customize_replace.htm&release=264.0.0&type=5 "As your business changes, replace picklist values with more relevant alternatives. Replacing a value globally replaces that field value on all existing records."). These steps remove existing values.

1. Go to the picklist.
    - For a global picklist value set: From Setup, in the Quick Find box, enter picklist, and then select **Picklist Value Sets**.
    - For a picklist on an object, go to the object’s fields area. For example, for an Account picklist: From Setup, in the Quick Find box, enter Account, and then under Accounts, select **Fields**.
2. Click the picklist name.
3. To remove a value from the picklist, click **Del** next to the value’s name.
    
    Decide whether to replace the value or leave it blank. If you replace the value with a blank value, existing records don’t display the value. To keep the value on existing records, select **Deactivate** instead of **Del**.
    
    A picklist must have at least one active value. If you have one value in a picklist, there’s no option to delete that value.

Keep these considerations in mind when you replace a picklist value.

- For orgs using record types, include some or all values from the master picklist in different record types to offer a subset of values to users based on their profile.
- Some [special picklists,](https://help.salesforce.com/s/articleView?id=platform.picklists_with_additional_information.htm&release=264.0.0&type=5 "These standard picklist fields have additional information that you can edit.") such as opportunity Stage, Task Priority, Task Status, Lead Status, and Case Status, prompt you to map the deleted value to another existing value in all your org’s records. You can map the values or leave your existing data unchanged.
- Using the option to replace a picklist value while deleting the current value doesn’t trigger workflow rules.

#### See Also

- [Replace a Picklist Value](https://help.salesforce.com/s/articleView?id=platform.customize_replace.htm&language=en_US)