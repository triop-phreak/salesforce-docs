---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edde2558a0a1baeec979441284567005373161f36db86859ed02fda2f77809eb
title: Apply Contract Changes to Member Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_apply_contract_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_apply_contract_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e539499644492afff87285cc1e8902af330c71215a2318313aebb57a6d5a589f
description: Update the affected member policies in one bulk operation from the endorsed contract configuration.
products:
  - Insurance
release: "264"
---
# Apply Contract Changes to Member Policies

Update the affected member policies in one bulk operation from the endorsed contract configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- The endorsed contract version exists.
- A group census is linked to the endorsed contract.
- The Census Type is Contract Mid-Term Adjustment.
- The contract and census belong to the same account.
- The cost impact is reviewed.

After the endorsed contract and Contract MTA census are prepared and the cost impact is reviewed, apply the changes to the affected member policies.

1. Open the Contract MTA census.
2. Verify the member and plan selections.
3. Select **Adjust Policies**.
4. Wait for the asynchronous adjustment process to complete.
5. Review the completion notification.
6. If errors are reported, download the attached CSV file.
7. Correct the affected census data.
8. Reprocess the adjustment.

The adjustment process runs asynchronously and applies the changes from the Contract MTA census to the affected member policies. Only members included in the census are processed.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example For Globex Inc., the adjustment creates a new Medical Basic policy for Sarah and James. Sarah receives a new endorsed version of her Dental Basic policy, while James’s existing Dental Basic policy is canceled.