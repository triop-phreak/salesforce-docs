---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f89be5b0de9dabb0671dd260544fccd89e85edf557210ade93f7ef083e1b6380
title: Set Up Manage Card Usage as a Self-Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_manage_card_usage_as_a_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_manage_card_usage_as_a_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e8994b0bb344bdcd904288d3e8049bf00404a1afc345a1e950f62fa6a796a72
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to manage card usage.
products:
  - Financial Services
release: "264"
---
# Set Up Manage Card Usage as a Self-Service Process

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to manage card usage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164437e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164437e57 ">To set up the Manage Card Usage self-service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164437e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin, see [Setup and Configuration of the Manage Card Usage Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_manage_card_usage_service_process.htm&release=264.0.0&type=5 "Give your service reps an easy-to-follow process to help customers set and adjust their card usage limits, by enabling the Manage Card Usage service process through Service Process Studio.").

1. On the Financial Services Client portal, [configure the Manage Card Usage service process for self-service](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&language=en_US).
2. Assign the user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.