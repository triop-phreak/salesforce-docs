---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae55ed5e9c022df012d767370748412c55755394bf9d65291069b87c40eb5e8f
title: Set Up Report First Notice of Loss for Homeowners as a Self-Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_self_service_home_fnol_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_self_service_home_fnol_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15dd90fe2da1d60ab854f879e089d7f62201ba08ed721e28ac0f9c37eff07f05
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to submit a Report First Notice of Loss for Homeowners request.
products:
  - Financial Services
release: "264"
---
# Set Up Report First Notice of Loss for Homeowners as a Self-Service Process

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to submit a Report First Notice of Loss for Homeowners request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d220348e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d220348e69 ">To set up the Report First Notice of Loss for Homeowners self-service
              process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220348e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, [Set Up and Configure the Report First Notice of Loss for Homeowners Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_setup_configure.htm&release=264.0.0&type=5 "Use Service Process Studio to enable the Report First Notice of Loss for Homeowners service process to give your service reps a simple workflow for capturing customer requests to report the First Notice of Loss for Homeowners.").

1. On the Financial Services Client portal, [configure the Report First Notice of Loss for Homeowners service process for self service](https://help.salesforce.com/s/articleView?language=en_US&id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm).
2. Assign user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.