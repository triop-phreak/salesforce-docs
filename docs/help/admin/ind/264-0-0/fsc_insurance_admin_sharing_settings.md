---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9634451e574e75e890e010b990307f314c351313cf300722a7c993cfbc681a2e
title: Edit Sharing Settings for Insurance Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fd78927f7097365a7c7e448969529345923ecfc0757e95ee59b6dcb36a8d839
description: You can control access to data at different levels. For example, you can control the access that a user has to objects by assigning object permissions. Within an object, you can control which fields a user has access to by using field-level security. You can control access to data at the record level by assigning sharing settings. Review the default sharing settings for Insurance objects and modify them based on your needs.
products:
  - Financial Services
release: "264"
---
# Edit Sharing Settings for Insurance Objects

You can control access to data at different levels. For example, you can control the access that a user has to objects by assigning object permissions. Within an object, you can control which fields a user has access to by using field-level security. You can control access to data at the record level by assigning sharing settings. Review the default sharing settings for Insurance objects and modify them based on your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. Under Organization-Wide Defaults, review the access levels for the following objects. By default, they are set to Private.
    
    - Business Milestone
    - Claim
    - Coverage Type (available when the Access Master List of Coverage Types org pref is enabled)
    - Customer Property
    - Insurance Policy
    - Insurance Policy Asset
    - Producer
    - Producer Policy Assignment (available when the Let Multiple Producers Work on the Same Policy org pref is enabled)
    - Product Coverage (available when the Access Master List of Coverage Types org pref is enabled)
    - Securities Holding
    - Worker Compensation Coverage Class
3. To change an access level, click **Edit**.
4. For each object, select the default access you want to use.
5. Save your changes.