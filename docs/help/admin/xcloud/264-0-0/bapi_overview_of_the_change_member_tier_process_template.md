---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea7790c10f4f453c4bf340cb08021d99d1a610d64595379ce5987244744d6afe
title: Overview of the Change Member Tier Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bapi_overview_of_the_change_member_tier_process_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bapi_overview_of_the_change_member_tier_process_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad1c50b22ae4cfa55940de5dcd2303efd8895323a1cfed46c9163077d3138565
description: Learn about the Change Member Tier process template and its components. Also, understand how you can use the template to create a loyalty program process and execute the process.
products:
  - Loyalty Management
release: "264"
---
# Overview of the Change Member Tier Process Template

Learn about the Change Member Tier process template and its components. Also, understand how you can use the template to create a loyalty program process and execute the process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

## What Does the Template Contain?

The template contains a rule and set of parameters. The Change Member Tier rule has only one rule step to upgrade or downgrade the tier of loyalty program members in the loyalty tier group based on the input parameters. The parameters store values that the rule uses to change member’s tiers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41100e85">Rule Step Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41100e88">What Does the Rule Step Do?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41100e91">Parameters used in the Step</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41100e94">What Does the Parameter Do?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41100e97">Examples of Customization</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rule Step Name" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d41100e85 ">Change Member Tier</td>

            <td data-label="What Does the Rule Step Do?" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d41100e88 ">Upgrades or downgrades a member’s tier based on the input
              parameters.</td>

            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e91 ">ReasonForChange</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e94 ">This input parameter stores the reason for changing the member’s tier: Resolve Tier
              Conflict, VIP Member, and Based on Past Activities or Tier. Include any new reasons, if
              required.</td>

            <td data-label="Examples of Customization" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d41100e97 ">If your program has multiple tier groups, then you can customize
              the change tier action for each tier group by cloning the Change Member Tier
              template and selecting the required tier group. Each clone is applicable for one
              tier group only.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e91 ">NewTier</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e94 ">This input parameter stores the name of the tier that the member is being changed
              to.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e91 ">CustomTierExpirationDate</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e94 ">This input parameter stores the custom date on which the new tier must expire.
              For example, to reward achievements such as joining a partner program, upgrade
              member tiers for a specific duration.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e91 ">Previous Tier</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e94 ">This output parameter stores the name of the member’s tier before
              change.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e91 ">CurrentTier</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e94 ">This output parameter stores the name of the member’s current tier.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e91 ">EffectiveDate</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e94 ">This output parameter stores the date on which the member tier is
              effective.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e91 ">TierExpirationDate</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e94 ">This output parameter stores the date on which the member tier expires.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e91 ">HasTierUpgrades</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e94 ">This output parameter indicates whether the tier change is an upgrade.</td>

          </tr>
        </tbody>
      </table>

## How Can You Execute the Processes Created Using the Change Member Tier Process Template?

Loyalty Management provides a Business API to execute processes created by cloning loyalty program process templates. You can integrate the external system and Loyalty Management with the [Change Member Tier API](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_update_tier.htm) by executing it as per the input parameters.

- The API is executed when you want to change the tier of your loyalty members in the loyalty tier group.
- The MemberId or MembershipNumber, CurrentTier, and ReasonForChange are provided in the API request.

In the API, you must specify these values to execute the API for your cloned process:

- In the API endpoint, specify the API name of your cloned process.
- In the API request, specify the values for the parameters that are used in the Change Member Tier rule.
    
    You must specify the MembershipNumber or MembershipId, NewTier, and ReasonForChange to change the member’s tier.

When you execute the API, it runs the loyalty program process and the process changes the member’s tier using the value provided in the API request.

## Examples of How You Can Use the Template

You can clone and extend the template based on your requirements. Here’s one you can use the process template:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41100e250">Use Case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41100e253">How to Achieve the Use Case?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e250 ">When a member upgrades a tier, you want to issue a voucher.</td>

            <td data-label="How to Achieve the Use Case?" class="slds-cell-wrap" style="vertical-align:top;" headers="d41100e253 ">
              <p>From the cloned process, go to the Change Member Tier rule and add a rule step to
                issue a voucher.</p>
              <ul>
                <li>Clone the template.</li>
                <li>In the Change Member Tier rule: Click Add Action and then Issue Voucher. Define the
                  input parameters such as Voucher Definition Name and Voucher Code.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>