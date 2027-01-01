---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89268eb15e3f8a16eb32769ac44bf5f19b8b2a6c9a9adc69dfa838b7a2a514c6
title: Provision Alumni with Required Profiles and Auto-Create User Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_ap_provision_alumni_and_auto_create_user_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_ap_provision_alumni_and_auto_create_user_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1958332e4fcb49efbe8b8169073247117a3348a061b155c5156c811174dd5e96
description: Bulk provision alumni by assigning them the required profiles and permissions. Automatically create user records for new alumni entries in Salesforce.
products:
  - Service Cloud
release: "264"
---
# Provision Alumni with Required Profiles and Auto-Create User Records

Bulk provision alumni by assigning them the required profiles and permissions. Automatically create user records for new alumni entries in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108294e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108294e55 ">To perform provisioning and auto-create users in Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108294e55 ">
              <p style="margin-bottom:0;">Salesforce Administrator and Customer Community Plus Login User profiles along
                with the Employee Management user permission.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Alumni User Settings, and then select **Alumni User Settings**.
2. Provide values for Profile, Email Encoding, Domain Name, and Permission Set or Permission Set Group.
    
    Select Alumni Community User in the Profile field, and select Alumni Portal Community User in the Permission Set or Permission Set Group field. Both Profile and Email Encoding are required fields.
3. Go to the Alumni Users Creation section, and turn on Alumni Users Auto-Creation to automatically create users for new alumni entries in Salesforce.