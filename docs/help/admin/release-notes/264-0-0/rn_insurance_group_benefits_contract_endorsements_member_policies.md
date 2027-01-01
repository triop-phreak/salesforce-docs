---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3b5c6c26c8f9b2848ff71dbb8213dd8c4eaa01127e5f374bb0d85de51d203bb
title: Keep Member Policies Aligned with Contract Endorsements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_contract_endorsements_member_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_contract_endorsements_member_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de890bd7930f5d9db7db9128aa0aa2034300c12bd3d42b8cab7d0aff56b76264
description: Apply mid-term group insurance contract changes to eligible member policies during the policy term. When endorsed contract terms change, such as coverage modifications or group class eligibility updates, process affected members and their dependents based on their eligibility and benefit selections. Apply the appropriate member policy updates based on endorsed contract terms. Upload an updated employee roster with plan configurations to process member changes.
products:
  - Cross Cloud
release: "264"
---
# Keep Member Policies Aligned with Contract Endorsements

Apply mid-term group insurance contract changes to eligible member policies during the policy term. When endorsed contract terms change, such as coverage modifications or group class eligibility updates, process affected members and their dependents based on their eligibility and benefit selections. Apply the appropriate member policy updates based on endorsed contract terms. Upload an updated employee roster with plan configurations to process member changes.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Digital Insurance.

**How:** Create an endorsed version of the contract, then create a Contract Mid-Term Adjustment group census. Upload the census and click **Adjust Policies**. Alternatively, use the Group Endorsement API to apply contract adjustments to eligible member policies asynchronously.