---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0128f515cde6be52b8e2ba3bd4ef42aa80c997f7f0db78079b19879a67dfb94e
title: Set Up Reset PIN as a Self-Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_reset_pin_as_a_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_reset_pin_as_a_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1fba93f04f4c803ba0da1184c4a2ee79807f7a0ca8a7ad4de983b02a8de13d7
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process ‌to request a PIN reset.
products:
  - Financial Services
release: "264"
---
# Set Up Reset PIN as a Self-Service Process

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process ‌to request a PIN reset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166367e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166367e57 ">To set up the Reset PIN self-service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166367e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

See [Setup and Configuration of the Reset PIN Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_reset_pin_service_process.htm&release=264.0.0&type=5 "With Service Process Studio, enable the reset PIN service process so that your service reps can help their customers securely reset their PINs through an easy-to-follow process.").

1. On the Financial Services Client portal, [configure the Reset PIN service process for self-service](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&language=en_US).
2. Assign user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.