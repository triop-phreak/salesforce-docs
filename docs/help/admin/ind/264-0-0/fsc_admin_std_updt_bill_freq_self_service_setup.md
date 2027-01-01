---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 724d29433ec402e79758832dd03554f81682ddbe886e3c0b5ab4fafaf23ef28d
title: Set Up Update Billing Frequency as a Self-Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_std_updt_bill_freq_self_service_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_self_service_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8db38190d7429608c5e61f2745618212707f9e990789e212e1fb0908341a466e
description: Configure a self-service portal using the Financial Services Client Portal template and give your customer community users a self-guided process to end their insurance policies.
products:
  - Financial Services
release: "264"
---
# Set Up Update Billing Frequency as a Self-Service Process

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166487e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166487e71 ">To set up the Update Billing Frequency self-service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166487e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, [Set Up and Configure the Update Billing Frequency Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_setup_and_configuration.htm&release=264.0.0&type=5 "Use Service Process Studio to enable the Update Billing Frequency service process to give your service reps a simple workflow for capturing customer requests to update the billing frequency.").

1. On the Financial Services Client portal, [configure the Update Billing Frequency service process for self-service](https://help.salesforce.com/s/articleView?language=en_US&id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm).
2. Assign user permissions to access named credentials and external credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.