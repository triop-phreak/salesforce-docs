---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3496d5a3ba4e71d8e0bc6dca310e1af219e13ee821598f32ceea99cd131e89d
title: Set Up Notify Travel Plans as a Self-Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_notify_travel_plans_as_a_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_notify_travel_plans_as_a_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b45ef0ef18ab65b684e79501c22c0e68afcba1a6a68c49142e24adf69cf409b
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to provide notice about their travel plans.
products:
  - Financial Services
release: "264"
---
# Set Up Notify Travel Plans as a Self-Service Process for Retail Banking

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to provide notice about their travel plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d190219e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190219e57 ">To set up the Notify Travel Plans self-service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190219e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin, [Set Up and Configure the Notify Travel Plans Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_notify_travel_plans_service_process.htm&release=264.0.0&type=5 "Use Service Process Studio to enable the Notify Travel Plans service process to give your service reps an easy-to-follow process for capturing upcoming travel plans of your customers.").

1. On the Financial Services Client portal, [configure the Notify Travel Plans service process for self-service](https://help.salesforce.com/s/articleView?language=en_US&id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm).
2. Assign user permissions to access named credentials and external credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.