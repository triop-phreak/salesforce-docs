---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f171bb45da0bbce2eb2922b976ad0965bec58d379b5bd1a7c204189a74afc332
title: Create Customer Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_create_customer_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_customer_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce36eefc3374b4c6c9a76ca9774b67392036425ac488c6b0f67616b3e635662d
description: A customer template is the blueprint to create customer records. A customer template has reference to a sales organization, and therefore contains the metadata that defines the specifics of a process for the sales organization.
products:
  - Consumer Goods
release: "264"
---
# Create Customer Templates

A customer template is the blueprint to create customer records. A customer template has reference to a sales organization, and therefore contains the metadata that defines the specifics of a process for the sales organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105929e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105929e66 ">To create customer templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105929e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Customer Templates**.
2. Click **New**.
3. Enter a name and description for the template.
4. Select **Active**.
5. Select the roles applicable for the customer.
6. Select a sales organization.
7. Select the product hierarchy levels that products are aggregated at in an account plan.
    
    You can configure a maximum of four product levels, and you can't add the lowest level of the product hierarchy as a Product Aggregation level.
8. Select a KPI set that’s used for defining KPIs in the account plan of a customer.
9. Save your changes.