---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1afcac6884d5e2b80da3c83a6c258f8d316029424c03b02ab23a46097a4742f8
title: Protect Confidential Cases with Case Visibility Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_hr_svc_cnfd_case_policy_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_hr_svc_cnfd_case_policy_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6379d37d51d7443d6e1be87d785815ca455fa01c82d45a373d07156bd19dd79b
description: Control who can see confidential cases by defining visibility rules directly on the case object with the Policy Engine. When a policy is deployed, access to a confidential case is limited to the person who logs it, members of any queue the case is assigned to, users added to the case team, and users who have the HR Case Investigator custom permission. Previously, filing a confidential case required the public complaint case junction entity; now you work with the case object alone.
products:
  - Cross Cloud
release: "264"
---
# Protect Confidential Cases with Case Visibility Policies

Control who can see confidential cases by defining visibility rules directly on the case object with the Policy Engine. When a policy is deployed, access to a confidential case is limited to the person who logs it, members of any queue the case is assigned to, users added to the case team, and users who have the HR Case Investigator custom permission. Previously, filing a confidential case required the public complaint case junction entity; now you work with the case object alone.

**Where:** This change applies to Lightning Experience in Unlimited, Performance, and Enterprise editions with HR Service. Confidential case creation is supported in Employee Service Aura sites and in Unified Portal (LWR) sites.

**Who:** Users see a confidential case only if they log the case, belong to a queue the case is assigned to, are added to the case team, or have the HR Case Investigator custom permission. Admins deploying a policy need permissions to create custom fields and to edit case record layouts.

**How:** To deploy a policy, an admin creates a custom field, adds the field to the case record layout, and then deploys the policy from the card on the **Employee User Settings** page in Setup. The custom permission is deployed automatically with the policy. To route confidential cases, the admin also configures a confidential queue and sets up case assignment rules based on the custom field. For an Employee Service Aura site, adding the field to the record layout makes the confidential case control appear automatically. For a Unified Portal site, add the custom field to the flow so that the checkbox to lock a confidential case appears. Policies are switched off by default until an admin turns them on.