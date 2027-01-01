---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07c93dd7590f41b54be843957ae61a0ab1ad35639e85da7c94ced373d8318ad4
title: Set Up Data to Use Coverage Requirement Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_set_up_data_cds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_set_up_data_cds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 894c7e634ecddeafb179b88b53cc7dbf753f59c1ea56105c30152a68a3e402ec
description: To process and manage incoming coverage requirement discovery requests from providers, you need to ensure that your org has the required data.
products:
  - Health
release: "264"
---
# Set Up Data to Use Coverage Requirement Discovery

To process and manage incoming coverage requirement discovery requests from providers, you need to ensure that your org has the required data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d231884e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231884e66 ">To use Clinical Decision Support:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231884e66 ">Manage Clinical Decision Support </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231884e66 ">To create Purchaser Plan, Member Plan, Coverage Benefit, Coverage Benefit Item, and
              Coverage Benefit Item Limit records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231884e66 ">Health Cloud Member Services permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231884e66 ">To install Omnistudio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231884e66 ">Omnistudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Create a person account to represent the member.
2. Create Practitioner, Healthcare Provider, Healthcare Facility, and Location records.
3. Create Identifier records for the member, provider, healthcare facility, and location.
4. To represent the coverage details, create Purchaser Plan, Code Set, Coverage Benefit, Coverage Benefit Item with a code set, and Coverage Benefit Item Limit records.
5. Create an active member plan whose ID corresponds to a purchaser plan.

#### See Also

- [_Salesforce Help:_ Set Up Person Accounts to Represent Health Cloud Members and Patients](https://help.salesforce.com/s/articleView?id=ind.admin_person_account_overview.htm&type=5&language=en_US)
- [_Salesforce Help:_ Omnistudio for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_omnistudio.htm&type=5&language=en_US)
- [_Salesforce Help:_ Set Up Healthcare Providers](https://help.salesforce.com/s/articleView?id=ind.hc_provider_setup.htm&type=5&language=en_US)