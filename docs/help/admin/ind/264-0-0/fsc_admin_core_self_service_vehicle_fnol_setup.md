---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 461145be1d2d714fc0e5f131174a232e5ca7f52ff09cbe530fbd5751c3baf470
title: Set Up Initiate Vehicle First Notice of Loss as a Self-Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_self_service_vehicle_fnol_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_self_service_vehicle_fnol_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 267255798d93f3530502ad05d61ec1de6386172438c28200285fccb817047940
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to submit an Initiate Vehicle First Notice of Loss request.
products:
  - Financial Services
release: "264"
---
# Set Up Initiate Vehicle First Notice of Loss as a Self-Service Process

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to submit an Initiate Vehicle First Notice of Loss request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d188619e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188619e57 ">To set up the Initiate Vehicle First Notice of Loss self-service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188619e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin, [Set Up and Configure the Initiate Vehicle First Notice of Loss Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_setup_configure.htm&release=264.0.0&type=5 "Help your service reps to record important details of an auto claim by enabling the Initiate Vehicle First Notice of Loss service process through Service Process Studio.").

1. On the Financial Services Client portal, [configure the Initiate Vehicle First Notice of Loss service process for self service](https://help.salesforce.com/s/articleView?language=en_US&id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm).
2. Assign user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.