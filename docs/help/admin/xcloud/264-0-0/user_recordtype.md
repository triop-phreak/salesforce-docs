---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaa4a105749d4511137e9c380da6c9ec9939dc166f37fbe45ba2a5284368b247
title: Set Record Type Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_recordtype.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_recordtype.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cccd6632fa445571abd1083fd42cbb80bea57d4827f3fb387d242436471d379
description: Set an option to automatically insert your default record type when you create records. If you use this setting, you’re no longer prompted to select a particular record type.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set Record Type Preferences

Set an option to automatically insert your default record type when you create records. If you use this setting, you’re no longer prompted to select a particular record type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. From your personal settings, enter Record Type in the Quick Find box, then select **Set Default Record Types** or **Record Type Selection**—whichever one appears.
    
    If the Record Type Selection option isn’t available, your org isn’t using record types or multiple record types aren’t available.
2. Select the data type to specify that you want to use the default record type whenever you create that type of record. Otherwise, leave the box unchecked.
    
    If your org uses person accounts and you check the Account box, you automatically select the default record type for all account types. You can’t set separate default record type for business accounts and person accounts. If you work with both accounts types, leave the box blank.
    
    To appear in the available record types list, a custom object must have a custom tab created for it.
3. Click **Save**.