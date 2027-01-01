---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19275df8a210f8d1ab07a31325a7a9f6da081db4d96078018e4beb2c74361959
title: Turn On Dynamic Referral Creation Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_dynamic_referral_creation_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_dynamic_referral_creation_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3ef168c902d9874b9f0cf6cf1dc3b28fc13bdf9be9c8d7f5aa10230e8da998d
description: Turn on the Dynamic Referral Creation Form setting to replace the New Referral default action behavior with a guided, dynamic intake form experience.
products:
  - Financial Services
release: "264"
---
# Turn On Dynamic Referral Creation Form

Turn on the Dynamic Referral Creation Form setting to replace the New Referral default action behavior with a guided, dynamic intake form experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d340886e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d340886e68 ">Turn on Dynamic Referral Creation Form: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d340886e68 ">Referral Management Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that at least one referral intake configuration is active before enabling this preference.

By default, when a user clicks New Referral on a record page, the standard Salesforce referral record creation form is rendered. When you turn on the Dynamic Referral Creation Form setting, this default behavior is overridden and the system dynamically renders the intake form based on your active referral intake configuration, presenting users with a structured, multi-step guided experience instead.

1. From Setup, in the Quick Find box, find and select **Intelligent Referral Management**.
2. Click **Referral Intake Configurations**.
3. Turn on Dynamic Referral Creation Form.