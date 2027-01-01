---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42ef55d1a4b4d18eeb1e00dec4f898ce251ad7d41d6b1f993cedeb6da5d17c91
title: Create and Activate a Referral Intake Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_create_intake_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_intake_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73cb7319e6a600d943f2bf5bd692995ff12ddfe63ca8e532deff47cb29f681a0
description: Create and activate a referral intake configuration to design a guided, multi-step, multi-section intake form that controls how referral information is collected from users. Define the steps, sections, fields, and conditional logic that shape the form experience, so that when a user creates a referral, the intake form is dynamically rendered based on your configuration.
products:
  - Financial Services
release: "264"
---
# Create and Activate a Referral Intake Configuration

Create and activate a referral intake configuration to design a guided, multi-step, multi-section intake form that controls how referral information is collected from users. Define the steps, sections, fields, and conditional logic that shape the form experience, so that when a user creates a referral, the intake form is dynamically rendered based on your configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d107290e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107290e68 ">To create and activate a referral intake configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107290e68 ">
              <p>Referral Management Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC
                Foundation OR FSC Service OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find, and select **Intelligent Referral Management**.
2. Click **Referral Intake Configurations**.
3. Click **New Intake Configuration**.
4. Enter a configuration name and developer name.
5. Enter a description that provides context about this configuration's use case. For example, referral intake configuration for mortgage and loan referrals.
6. Select yes, to show a welcome page when a user opens a referral intake form.
    
    The welcome page is the first thing users see when they open the referral intake form, before any steps or fields are presented. Use it to set the context for the referral submission experience. For example, you can show terms and conditions, provide brief instructions, or present required compliance and privacy notices. Adding a welcome page is especially recommended for organizations in highly regulated industries where explicit user acknowledgment is required before data collection begins.
7. Add steps to organize the form into sequential pages.
8. To group related fields logically, add sections within each step.
9. Add fields to each section to capture the referral information you need.
10. Optionally, configure conditional logic on sections to disclose them progressively based on user inputs at runtime.
11. To customize the success page, configure rules to show additional confirmation messages after a referral is submitted. If no rules match, the default message appears. Skip this step if your business process doesn't require it.
12. Click **Next**.
13. Activate the configuration.