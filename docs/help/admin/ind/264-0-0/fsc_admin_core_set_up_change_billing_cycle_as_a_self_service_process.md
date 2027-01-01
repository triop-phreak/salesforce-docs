---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59f8e72737b2ae4dda6b7d998b5e5b5c70642e3b5903a67a27c0b3ed38f1d5cd
title: Set Up Change Billing Cycle as a Self-Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_change_billing_cycle_as_a_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_change_billing_cycle_as_a_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 469ecc3c4f56bf05cf6c288d4d61522bfd8e60fd71417b189a9c3958c1e1ff55
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to request a billing cycle change.
products:
  - Financial Services
release: "264"
---
# Set Up Change Billing Cycle as a Self-Service Process

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to request a billing cycle change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d168564e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168564e57 ">To set up the Change Billing Cycle self-service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168564e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin, see [Setup and Configuration of the Change Billing Cycle Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_change_billing_cycle_service_process.htm&release=264.0.0&type=5 "To give your service reps an easy-to-follow process for adjusting the payment due date or statement calculation date, enable the Change Billing Cycle service process by using Service Process Studio.").

1. On the Financial Services Client portal, [configure the Change Billing Cycle service process for self-service](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&language=en_US).
2. Assign user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.