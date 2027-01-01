---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb2fb2e98c864e597b75f144e8161c98222e2e1a4cb8b24536c7e57562fa2f76
title: Configure the Person Account Page Layout for Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_contact_center_configure_the_person_account_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_configure_the_person_account_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a91df79a51b302d63ae08acc8614ec86e8fcb35043fdffbb5cdbd786a1d31b4c
description: Help contact center agents view the member’s insurance plan details and medication statements at a glance in the Contact Center. Add important fields like Gender and Birthdate to the person account page layout so that they show up in the Profile card. Add Medication Statements and Member Plans to the person account record’s related lists.
products:
  - Health
release: "264"
---
# Configure the Person Account Page Layout for Contact Center

Help contact center agents view the member’s insurance plan details and medication statements at a glance in the Contact Center. Add important fields like Gender and Birthdate to the person account page layout so that they show up in the Profile card. Add Medication Statements and Member Plans to the person account record’s related lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165755e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165755e66 ">To use the Contact Center for Health Cloud </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165755e66 ">Contact Center for Health Cloud permission set</td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to Object Manager.
2. Select Person Account, and then select Page Layouts.
3. Click **Person Account Layout**.
4. Move the Gender and Birthdate fields to the editable part of the page.
5. Click **Related Lists**.
6. Move the Medication Statements, Member Plans, and Service Appointments related lists to the editable part of the page.
7. Save your changes.