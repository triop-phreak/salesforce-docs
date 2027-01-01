---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5509bc5ba9d4392e8ccbf1c4fd176808b23ad968e639be1ec3c13c09512d2330
title: Create a Group Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_create_group_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_group_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 168b8eaf595df3fe970af7c28ba38b9c1f134304353246104312e82ce280d006
description: Group classes are groups of members who all receive similar benefits. Examples of group classes include Executives, Managers, and Directors.
products:
  - Insurance
release: "264"
---
# Create a Group Class

Group classes are groups of members who all receive similar benefits. Examples of group classes include Executives, Managers, and Directors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50986e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50986e70 ">To create a group class</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50986e70 ">Digital Insurance Group Census Quote Contract Management, Digital Insurance Group
              Census Quote Contract Management Partner Community</td>

          </tr>
        </tbody>
      </table>

A group class also sets the guardrails for member-specific plan configuration. A member's override starts from the eligibility of the member's group class and doesn't change the configuration of other members in that class. For more information, see [How Bespoke Plan Configuration Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_plan_configuration.htm&release=264.0.0&type=5 "Use bespoke plan configuration to allow specific group members to override their default plans and coverage attributes within the guardrails set by their group class.").

1. From the App Launcher, find and select **Group Class**.
2. Click **New**.
3. Enter these details:
    
    - Specify a group class name. For example, Executives.
    - Select an account associated with this group class.
4. Save your changes.