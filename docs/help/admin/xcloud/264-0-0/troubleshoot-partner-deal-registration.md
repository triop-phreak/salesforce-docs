---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c41ae5ffbf15ee51a98f658b1b4a8403ef5e8261a70fc0f0a6959e6947444cd3
title: Troubleshoot Partner Deal Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/troubleshoot-partner-deal-registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.troubleshoot-partner-deal-registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c99efa8d394a98ec8b700dd5474f18a44ce49dfb641ccb50783b2088a3ad2cbd
description: Use these checks to resolve common Partner Deal Registration setup and runtime issues.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Troubleshoot Partner Deal Registration

Use these checks to resolve common Partner Deal Registration setup and runtime issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Partner Cloud with Deal Registration for Partners enabled in Salesforce Go.</td></tr></tbody></table>

| Issue | Likely Cause | Resolution |
| --- | --- | --- |
| Approvers do not receive notification emails. | Approver groups have no members, or no routable owner is available. | Confirm that primary and secondary groups have members, or confirm routing to the partner account owner. Verify the active notification flow version. |
| Channel managers cannot find submitted leads. | The channel manager profile does not have the Deal Registration record type, or list view filters are incorrect. | Assign the Deal Registration record type to the channel manager profiles used in your org. Then update list view filters. |
| Potential duplicates are empty for obvious duplicate submissions. | The standard lead duplicate rule is inactive or configured incorrectly. | Activate the rule and keep it non-blocking. See [Configure Duplicate Detection for Deal Registrations](https://help.salesforce.com/s/articleView?id=xcloud.configure-duplicate-detection.htm&release=264.0.0&type=5 "Update the standard lead duplicate rule so channel managers can review duplicate deals without blocking partner submissions."). |
| Submitted deals are missing the Deal Registration record type. | Customized Partner Deal Registration flow does not resolve the correct record type. | Review active flow logic and confirm record type lookup and create-lead mapping. |
| Deals do not advance through the approval stages. | The active approval flow version is inactive or misrouted. | Activate the correct approval flow version and validate stage routing to approver groups. |