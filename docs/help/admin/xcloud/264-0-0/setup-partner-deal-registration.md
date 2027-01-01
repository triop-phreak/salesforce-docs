---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebb670888d244f8a582a4f173e19523c1964bfb30985f1a03bfa0572d3e93903
title: Set Up Partner Deal Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup-partner-deal-registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup-partner-deal-registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bbdf29d40b051d7fa0aa386f71ee37c3b73685d8a008f8eaba66945ee4bc3ec
description: Enable Partner Deal Registration and complete required manual configuration for lead statuses, lead process, record type assignment, and user experiences.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Set Up Partner Deal Registration

Enable Partner Deal Registration and complete required manual configuration for lead statuses, lead process, record type assignment, and user experiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Partner Cloud with Deal Registration for Partners enabled in Salesforce Go.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d5865e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5865e58 ">Enable feature and configure setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5865e58 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5865e58 ">Assign record types to profiles</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5865e58 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5865e58 ">Create and activate flows</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5865e58 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5865e58 ">Edit Experience Cloud site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5865e58 ">Create and Set up Experiences</td>

          </tr>
        </tbody>
      </table>

Complete [Partner Deal Registration Prerequisites](https://help.salesforce.com/s/articleView?id=xcloud.partner-deal-registration-prerequisites.htm&release=264.0.0&type=5 "Before you turn on Partner Deal Registration, verify that Partner Cloud setup, approver routing, and lead page requirements are in place.").

Use this setup sequence to verify generated assets, align lead configuration, and prepare channel manager and partner experiences.

- **[Configure Duplicate Detection for Deal Registrations](https://help.salesforce.com/s/articleView?id=xcloud.configure-duplicate-detection.htm&release=264.0.0&type=5)**  
    Update the standard lead duplicate rule so channel managers can review duplicate deals without blocking partner submissions.
- **[Map Lead Fields to Opportunity Fields for Deal Registration](https://help.salesforce.com/s/articleView?id=xcloud.map-lead-fields-to-opportunity-fields.htm&release=264.0.0&type=5)**  
    When users convert approved deal leads to opportunities, mapped deal data carries forward.
- **[Customize Deal Approval Notifications](https://help.salesforce.com/s/articleView?id=xcloud.customize-approval-notifications.htm&release=264.0.0&type=5)**  
    To change notification recipients or message content, create and activate your own version of the Notify Approvers of a Deal flow.
- **[Review and Approve Deal Registrations](https://help.salesforce.com/s/articleView?id=xcloud.review-and-approve-deal-registrations.htm&release=264.0.0&type=5)**  
    As a channel manager, review submitted deal registrations from Leads, check duplicates, and approve or reject each deal with Orchestration Work Guide.

## Enable and Verify Deal Registration Assets

1. Enable Deal Registration in Salesforce Go.
    
    In Setup, open **Salesforce Go**, filter to **Partner Cloud**, open **Deal Registration for Partners**, and turn on **Turn on Deal Registration for Partners**.
2. Verify that automated setup created required assets.
    
    Confirm that setup created the Deal Registration lead process and Deal Registration lead record type.
    
    Also confirm that setup created a partner-facing registration flow, an approval flow, and an approver notification flow.

## Align Lead Status, Process, and Record Type

1. Review existing Lead Status values used by out-of-the-box flows.
    
    By default, deal registration reuses existing statuses.
    
    If you customize status values, update all flow references and lead process mappings that use those statuses.
2. Confirm that the Deal Registration lead process maps to the correct statuses.
    
    Verify that submitted, approved, and rejected outcomes map to the statuses your org uses.
3. Confirm that the Deal Registration lead record type points to the Deal Registration lead process.
    
    Then assign the record type to the channel manager and partner user profiles used in your org.

## Configure the Channel Manager Experience

1. Create and assign a channel manager lead layout.
2. Add Potential Duplicates and Orchestration Work Guide to the Lead record page.
3. Review the Partner Deal Approval flow stages and constants.
4. Choose how to create the approval flow version that you activate.
    
    Use **Save As** on the standard approval flow, or create a custom flow from the **Deal Approval** template. Then apply org-specific updates before activation.

## Configure the Partner Experience

1. Create and assign a partner lead layout.
2. Review the Partner Deal Registration flow.
3. Verify that the lead record URL formula, such as BaseURL, generates a valid lead link.
4. Place the flow component on the partner site Deal Registration page.

Continue with duplicate rule behavior, field mapping, reports, referral code support, and notification customization in related topics.

- [Configure Duplicate Detection](https://help.salesforce.com/s/articleView?id=xcloud.configure-duplicate-detection.htm&release=264.0.0&type=5 "Update the standard lead duplicate rule so channel managers can review duplicate deals without blocking partner submissions.")
- [Map Lead Fields to Opportunity Fields](https://help.salesforce.com/s/articleView?id=xcloud.map-lead-fields-to-opportunity-fields.htm&release=264.0.0&type=5 "When users convert approved deal leads to opportunities, mapped deal data carries forward.")
- [Install Deal Registration Reports](https://help.salesforce.com/s/articleView?id=xcloud.install-deal-registration-reports.htm&release=264.0.0&type=5 "Install the prebuilt Deal Registration report folder in Salesforce Go to track submission volume, outcomes, and duplicate activity.")