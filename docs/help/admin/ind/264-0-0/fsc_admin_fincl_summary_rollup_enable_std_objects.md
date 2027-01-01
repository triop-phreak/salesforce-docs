---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da03988b3a8a371dddf8ed9ef7332a18f41dbb56c53c39c273d7a838ecd4a8e6
title: Enable Financial Services Cloud Standard Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fincl_summary_rollup_enable_std_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_enable_std_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5227abaec9b1de36e0871ff67ed1ce485101f882f4ce271d4ff1404a5edae9d5
description: To aggregate financial information from Financial Account and related standard objects, enable the Financial Account Management Standard Objects setting.
products:
  - Financial Services
release: "264"
---
# Enable Financial Services Cloud Standard Objects

To aggregate financial information from Financial Account and related standard objects, enable the Financial Account Management Standard Objects setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136295e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136295e69 ">To enable Financial Services Cloud Standard Objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136295e69 ">
              <p>Industry Service Excellence OR Industry Sales Excellence</p>
              <p>AND</p>
              <p>Omnistudio
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension
                OR FSC Sales OR FSC Service OR Financial
                Services Cloud Foundations</p>
            </td>

          </tr>
        </tbody>
      </table>

Turn on the Financial Account Management Standard Objects setting if you plan to use any of the Data Processing Engine templates that aggregate information from [Financial Account and related standard objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_managed_pkg_to_std_object_mapping.htm&type=5&language=en_US).

1. From Setup, find and select **Financial Account Settings**.
2. Turn on Financial Account Management Standard Objects.