---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e43f8dcdbda2ec5333047c85c57ec9226ecf9a1fd1bfc9d0bd8428749ead970a
title: Configure Set Up Required Minimum Distribution as a Self-Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_self_service_required_minimum_distribution_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_self_service_required_minimum_distribution_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb6ad2c52f3cb368a8d44d28996557d47fc4864bddb7ecd7fea60e2e0ae18131
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to set up the required minimum distribution for their retirement accounts.
products:
  - Financial Services
release: "264"
---
# Configure Set Up Required Minimum Distribution as a Self-Service Process

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to set up the required minimum distribution for their retirement accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173380e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173380e57 ">To set up the Set Up Required Minimum Distribution self-service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173380e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin, [set up and configure the Set Up Required Minimum Distribution service process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_setup_configure.htm&release=264.0.0&type=5 "Give your service reps an easy-to-follow process to help customers select payment schedules and payment options, by enabling the Set Up Required Minimum Distribution service process through Service Process Studio.").

1. On the Financial Services Client portal, [configure the Set Up Required Minimum Distribution service process for self-service](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&release=264.0.0&type=5 "Configure the prebuilt financial service processes for self-service so that customer community users can initiate the service processes directly from a self-service portal, such as the Financial Services Client Portal.").
2. Assign user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.