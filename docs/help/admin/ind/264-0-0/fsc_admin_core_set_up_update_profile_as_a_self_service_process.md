---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebf5ed85e4501784e35ac35efecf4ea88733062e7fb72779d26682fff79af408
title: Set Up Update Profile as a Self-Service Process for Wealth Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_update_profile_as_a_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_update_profile_as_a_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d25e47b205b0a0484e36911d9d817d21954070f97e62eb95d1c64ab9522b7ac4
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to update their profile information.
products:
  - Financial Services
release: "264"
---
# Set Up Update Profile as a Self-Service Process for Wealth Banking

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to update their profile information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105457e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105457e57 ">To set up the Update Profile self-service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105457e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin, see [Setup and Configuration of the Update Profile Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_update_profile_service_process.htm&release=264.0.0&type=5 "Give your reps an easy-to-follow process for capturing the customer requests to update profile information by enabling the Update Profile service process through Service Process Studio.").

1. On the Financial Services Client portal, [configure the Update Profile service process for self-service](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&release=264.0.0&type=5 "Configure the prebuilt financial service processes for self-service so that customer community users can initiate the service processes directly from a self-service portal, such as the Financial Services Client Portal.").
2. Assign user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.