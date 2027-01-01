---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f54db3c104155578ca07919b9b02cf402675a7903fb0ac5ed196710217a76531
title: Set Up Compliant Data Sharing for Stage Management Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_compliant_data_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_compliant_data_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a798fde877905a2030857599fe3def6dfd31e0dd8e4f786201cb3dc3f475d92e
description: Admins and compliance managers can use Compliant Data Sharing to configure advanced data sharing rules, so that they can improve compliance with regulations and company policies. They can control and monitor what data gets shared with whom, without writing complex code.
products:
  - Financial Services
release: "264"
---
# Set Up Compliant Data Sharing for Stage Management Digital Origination for Lending

Admins and compliance managers can use Compliant Data Sharing to configure advanced data sharing rules, so that they can improve compliance with regulations and company policies. They can control and monitor what data gets shared with whom, without writing complex code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d241014e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241014e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241014e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241014e69 ">To configure Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241014e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241014e69 ">To run Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241014e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241014e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241014e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241014e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241014e69 ">Use Compliant Data Sharing</td>

          </tr>
        </tbody>
      </table>

In this example, set up Compliant Data Sharing for the Application Form Product, Application Form, and Party Profile objects so that agent and underwriter access levels change as the personal loan application moves through each stage.

1. [configure your org for compliant data sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_cds.htm&type=5&language=en_US).
    
    To get the benefits of Compliant Data Sharing, set org-wide sharing settings for supported objects to Private or Public Read-Only for the Application Form Product, Application Form, and Party Profile objects.
2. [configure page layouts for compliant data sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_configure_page_layouts.htm&type=5&language=en_US).
3. [manage users in compliant data sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_manage_users.htm&type=5&language=en_US).