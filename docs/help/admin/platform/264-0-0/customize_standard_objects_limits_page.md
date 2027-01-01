---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8431b9cb127a40f69f90b5405ceb80aba728c6df81c06e4a5acb2530b9a5608a
title: Standard Object Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_standard_objects_limits_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_standard_objects_limits_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49aee5c597d6aadce2032c3f5e541cf56557c4ecc35ae086024241eafe25fba1
description: Standard object limits include usage details for object customizations, such as the custom fields you’ve added or sharing rules you’ve applied to an object.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Standard Object Limits

Standard object limits include usage details for object customizations, such as the custom fields you’ve added or sharing rules you’ve applied to an object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

The list varies depending on the object. When a customization exceeds the allowed limit for the object, or reaches 75% of the limit, a tip displays that suggests what you can do next.

Refer to the standard object limits page when you’re planning to customize a particular standard object or to monitor the usage and limits of customizations on that object.

To see an object’s usage:

- If you’re using Lightning Experience, from Setup, open the Object Manager, click the name of the object you want to see the usage for, and then go to Object Limits.
- If you’re using Salesforce Classic, from Setup, enter the object name in the Quick Find box, and then select Limits under that object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note The object limit percentages are truncated, not rounded. For example, if your org uses 95.55% of the limit for a particular customization, the object limit displays 95%.

#### See Also

- [_Knowledge Article_: Increase the maximum relationships (master-detail plus lookup) allowed per object](https://help.salesforce.com/s/articleView?id=000386135&type=1&language=en_US)