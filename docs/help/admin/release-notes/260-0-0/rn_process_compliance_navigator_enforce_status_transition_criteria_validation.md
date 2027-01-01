---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c2f87276a5249b88d997362e7113e5290f86e8092039d97eead44ad0f740aa2
title: Enforce Validation Criteria for Regulations and Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_process_compliance_navigator_enforce_status_transition_criteria_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_process_compliance_navigator_enforce_status_transition_criteria_validation.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05566902067d33f8bc8985919535ba0fe2bad95c166620430677c492f78b096b
description: Maintain an auditable and compliant lifecycle for managing your organization’s regulations and internal policies by using the Regulation and Policy Status Transition and Validation Criteria setting. Acting as a governance gatekeeper for compliance officers, the setting enforces criteria before updating regulation version or compliance policy version.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Enforce Validation Criteria for Regulations and Policies

Maintain an auditable and compliant lifecycle for managing your organization’s regulations and internal policies by using the Regulation and Policy Status Transition and Validation Criteria setting. Acting as a governance gatekeeper for compliance officers, the setting enforces criteria before updating regulation version or compliance policy version.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, and Unlimited editions with Process Compliance Navigator.

**Why:** This setting prevents premature activation or incorrect retirement of rules so that your organization always operates on the legally effective version of a regulation or policy. For example, you can publish a regulation version only when all of the associated regulation clause versions are published or active. Previously, users could update the status field on the regulation version or compliance policy version without enforced transition and validation criteria.

**How:** From Setup, select **Compliance**, and then select **Regulation and Policy Status Transition and Validation Criteria**.

#### See Also

- [_Salesforce Help_: Process Compliance Navigator: Turn on Regulation and Policy Status Transition and Validation Criteria (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_regulation_policies_transition_validations.htm&language=en_US)