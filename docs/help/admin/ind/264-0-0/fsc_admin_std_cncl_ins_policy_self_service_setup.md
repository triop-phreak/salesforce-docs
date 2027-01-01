---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efd77c33afaaf96b5e43c0d5e68ec6b44c1ee78ec0da0ff4eba449cbe3263baa
title: Set Up Cancel Insurance Policy as a Self-Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_std_cncl_ins_policy_self_service_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_cncl_ins_policy_self_service_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 045ed26ad48d4b734732dbd8d923724fb0e0db2bcbb2e3ef4a12b7bccce53088
description: Configure a self-service portal using the Financial Services Client Portal template and give your customer community users a self-guided process to end their insurance policies.
products:
  - Financial Services
release: "264"
---
# Set Up Cancel Insurance Policy as a Self-Service Process

Configure a self-service portal using the Financial Services Client Portal template and give your customer community users a self-guided process to end their insurance policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d350032e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d350032e71 ">To set up the Cancel Insurance Policy self-service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d350032e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, [Set Up and Configure the Cancel Insurance Policy Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_cncl_ins_policy_setup_and_configuration.htm&release=264.0.0&type=5 "Use Service Process Studio to enable the Cancel Insurance Policy service process to give your service reps an easy-to–follow process for capturing insurance policy cancellation requests of your customers.").

1. On the Financial Services Client portal, [configure the Cancel Insurance Policy service process for self-service](https://help.salesforce.com/s/articleView?language=en_US&id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm).
2. Assign user permissions to access named credentials and external credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.