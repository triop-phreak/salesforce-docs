---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fe38fc4a0acd18bfb932ded5278c97920f79eff1a93942a381120eef3c1ca40
title: Set Up Request Insurance Proof as a Self-Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_req_ins_proof_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_req_ins_proof_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 124c3c77143bd3ea8434a2d00b216122ffc73dcc25a637740f8b6627c2982799
description: Give your customer community users a self-guided process for requesting you to provide the proof of insurance by configuring a self-service portal from the Financial Services Client Portal template.
products:
  - Financial Services
release: "264"
---
# Set Up Request Insurance Proof as a Self-Service Process

Give your customer community users a self-guided process for requesting you to provide the proof of insurance by configuring a self-service portal from the Financial Services Client Portal template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d264453e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d264453e46 ">To set up the Request Insurance Proof self-service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d264453e46 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin, make sure that you set up the Request Insurance Proof service process. See [Setup and Configure the Request Insurance Proof Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_ins_proof.htm&release=264.0.0&type=5 "Use the Service Process Studio to enable the Request Insurance Proof service process to give your reps a simplified process for requesting ‌a proof of insurance.").

1. Configure the Update Email or Phone service process for self-service on the Financial Services Client Portal. Complete all steps for [configuring self-service for standard retail banking service processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&release=264.0.0&type=5 "Configure the prebuilt financial service processes for self-service so that customer community users can initiate the service processes directly from a self-service portal, such as the Financial Services Client Portal.").
2. Assign user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.