---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efe93665c402f4e1c25b28ac5aff43311d1d651ad2113ae2ca6a091e8ea44f78
title: Enforce Compliance Control Testing Status Transition and Validation Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_process_compliance_navigator_control_test_status_transition_validation_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_process_compliance_navigator_control_test_status_transition_validation_criteria.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afde97b277b5d89643535fea227edaaf07f69494503738752ccaafee3d2d133d
description: Strengthen your compliance framework and create an audit trail with the new Compliance Control Testing Status Transition and Validation Criteria setting. This setting enhances data governance by enforcing mandatory validation and transition rules whenever a user modifies the status of a Compliance Control Version Test Execution record. By locking down key attributes and transitions, this setting prevents the creation of inconsistent or unverifiable test evidence. For example, when the setting is turned on, enforce a rule that if the execution status is completed, a user can’t update it to a different value.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Enforce Compliance Control Testing Status Transition and Validation Criteria

Strengthen your compliance framework and create an audit trail with the new Compliance Control Testing Status Transition and Validation Criteria setting. This setting enhances data governance by enforcing mandatory validation and transition rules whenever a user modifies the status of a Compliance Control Version Test Execution record. By locking down key attributes and transitions, this setting prevents the creation of inconsistent or unverifiable test evidence. For example, when the setting is turned on, enforce a rule that if the execution status is completed, a user can’t update it to a different value.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, and Unlimited editions with Process Compliance Navigator.

**How:** From Setup, select **Compliance**, and then select **Compliance Control Testing Status Transition and Validation Criteria**.

#### See Also

- [_Salesforce Help_: Process Compliance Navigator: Turn on Compliance Control Testing Status Transition and Validation Criteria (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_compliance_test_transition_validation_status.htm&language=en_US)