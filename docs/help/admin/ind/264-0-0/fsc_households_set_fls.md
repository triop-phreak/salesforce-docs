---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 077d664713628f435ad8c49faeaf564619bd3c6ba6d3b2c2d92299315b4be271
title: Set Field-Level Security for Primary Member Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_set_fls.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_set_fls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76adabfc349c7a6b7ff1491ece0dd18c36bec6d82baab056ebfe5a40d7106814
description: To help wealth advisors designate the primary member of a household, give them access to the Primary Member and Primary Group fields on the Account Contact Relationship object.
products:
  - Financial Services
release: "264"
---
# Set Field-Level Security for Primary Member Fields

To help wealth advisors designate the primary member of a household, give them access to the Primary Member and Primary Group fields on the Account Contact Relationship object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d114030e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114030e68 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114030e68 ">
              <p>Manage Household Configurations permission</p>
              <p>AND</p>
              <p>Manage Profiles and Permission Sets permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, open Object Manager, and then in the Quick Find box, enter the object name.
    
    The object API name is AccountContactRelation in both the standard and managed package data models.
2. Select the object, and then click **Fields & Relationships**.
3. To set field-level security, follow these steps for each listed field.
    
    For the AccountContactRelation managed package object, set the field-level security for these fields:
    
    - Primary\_\_c
    - PrimaryGroup\_\_c
    
    For the AccountContactRelation standard object, set the field-level security for these fields:
    
    - IsPrimaryMember
    - IsPrimaryGroup
    
    1. Select the field, and then click **Set Field-Level Security**.
    2. Select **Visible** for all the relevant profiles.
        
        Make sure that you update the field-level security for the financial advisor or wealth advisor user profiles. This profile is often used in creating households.
    3. Save your changes.