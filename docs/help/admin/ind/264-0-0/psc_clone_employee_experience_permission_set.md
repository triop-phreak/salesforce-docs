---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22cb641fe875f2088ad43d4da157035a467654ee1b4ea09ad5c1ea255324839d
title: Clone the Employee Experience for Public Sector Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_clone_employee_experience_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_clone_employee_experience_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7ea9ac9432bf4d25bb628fb5720e1af69db2a4bb5b279aa411f0893db8e41ac
description: Clone the Employee Experience for Public Sector permission set, add object access for assessment and complaint records, and assign the cloned permission set to platform users.
products:
  - Public Sector
release: "264"
---
# Clone the Employee Experience for Public Sector Permission Set

Clone the Employee Experience for Public Sector permission set, add object access for assessment and complaint records, and assign the cloned permission set to platform users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Complete the steps in [Enable the Complaint Resolution Agent](https://help.salesforce.com/s/articleView?id=ind.psc_enable_complaint_resolution_agent_for_platform_users.htm&release=264.0.0&type=5 "Set the required org preferences and assign permission sets to platform users so they can use the Complaint Resolution Agent on the Employee Experience portal.").

Cloning the standard permission set lets you grant platform users the additional object access that the Complaint Resolution Agent needs without modifying the original permission set.

1. Clone the **Employee Experience for Public Sector** permission set.
    
    See [Clone Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_clone.htm&language=en_US).
2. In the cloned permission set, grant **Read** access to these objects through Object Settings.
    1. Assessment Question
    2. Assessment Question Set
    3. Assessment Question Version
    4. Assessment Question Assignment
3. In the cloned permission set, grant **Read** and **Edit** access to these objects through Object Settings.
    1. Public Complaints
    2. Regulatory Codes
    3. Regulatory Code Violations
4. Assign the cloned permission set to each platform user who uses the Complaint Resolution Agent.
    
    See [Assign Permission Sets to Users](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&language=en_US).