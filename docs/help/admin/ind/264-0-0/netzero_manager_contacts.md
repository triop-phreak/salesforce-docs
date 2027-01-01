---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2d72a09f196b26d8e930f6ba5b3abd9892f4974fe3b722fa0d220df54384499
title: Create Net Zero Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb62b87022e997e76c1d05e2686678856d413e4ae47b056a2d4083218480aea6
description: Create a contact record for each of your key contacts and stakeholders. Associate a contact with an energy use record to link the contact information of the person responsible for providing the energy usage data with the record.
products:
  - Net Zero
release: "264"
---
# Create Net Zero Contacts

Create a contact record for each of your key contacts and stakeholders. Associate a contact with an energy use record to link the contact information of the person responsible for providing the energy usage data with the record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31604e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31604e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31604e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_tip.png)

Tip To link to standard Accounts and Contacts, ask your Salesforce admin to set up a lookup field between the Stationary Asset Environmental Source object and the standard Accounts and Contacts objects.

1. From Contacts, click **New**.
2. Enter the contact name.
3. You can choose the format of the name field.
    
    Use a consistent naming convention as how you enter the name affects the search in the Contacts list view.
4. Enter relevant optional information.
    
    Ensure that the email field is unique across all records.
5. Save your changes.