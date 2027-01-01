---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8449490600786aba2fec016fda80778524c87432529464c27667eb70b22c0204
title: Donor Support Agent Permission Set Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_donor_support_agent_perm_set_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_donor_support_agent_perm_set_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: babcd334dc4776830ffa07ebcbfbf65f69711e9dd35356173fa58cff0a5132e8
description: Give your agent the access to manage gift commitments by setting the object and field permissions for your cloned FundraisingExperienceCloud permission set.
products:
  - Education Cloud
release: "264"
---
# Donor Support Agent Permission Set Configuration

Give your agent the access to manage gift commitments by setting the object and field permissions for your cloned FundraisingExperienceCloud permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> Editions with an Agentforce or Einstein for Sales, Service, Platform, or Industry add-on license, where Fundraising is enabled. Requires each user to have the Agentforce or Einstein add-on to access the actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121324e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e70 ">To assign permission sets and set field-level security:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e70 ">FundraisingAccess permission set</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e70 ">To set up and use an AI agent for Nonprofit Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e70 ">
            <p>Manage Agentforce Employee Agents</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Manage AI Agents</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e70 ">To use the Donor Support Agent in Experience Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e70 ">
            <p>FundraisingExperienceCloud</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Manage Donations with Agentforce in
              Experience Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Before you set access to the objects and fields, clone the FundraisingExperienceCloud permission set for your donors to use the agent in your Experience Cloud site.

To use the Donor Support Agent in Experience Cloud, provide your cloned FundraisingExperienceCloud permission set with the specified access to these objects and fields.

Object Permissions  
| Object | Permissions |
| --- | --- |
| Gift Commitment | Read, Create, Edit, Delete, and View All Fields object permissions |
| Gift Commitment Change Attribution Log | Read, Create, Delete object permissions |
| Gift Commitment Schedule | Read, Create, Edit, Delete, and View All Fields object permissions |
| Gift Soft Credit | Read, Create, Edit, Delete, and View All Fields object permissions |
| Gift Transaction | Read, Create, Edit, Delete, and View All Fields object permissions |
| Gift Transaction Designation | Read, Create, Edit, Delete, and View All Fields object permissions |
| Payment Instrument | Read, Create, Edit, Delete, and View All Fields object permissions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Field Permissions">
        <caption>Field Permissions</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121324e238">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121324e241">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121324e244">Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e238 ">Gift Commitment Change Attribution Log</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">All fields</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="16" style="vertical-align:top;" headers="d121324e238 ">Gift Commitment</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Current Gift Commitment Schedule</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Donor</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Effective Start Date</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Effective Transaction Interval</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Effective Transaction Period</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Expected End Date</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Expected Total Commitment Amount</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Name</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Next Transaction Amount</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Next Transaction Date</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Status</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Total Commitment Schedule Amount</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Total Current Month</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Total Current Quarter</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Total Current Year</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Total Next Year</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="14" style="vertical-align:top;" headers="d121324e238 ">Gift Commitment Schedule</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Campaign</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Commitment Update Reason</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">End Date</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Gift Commitment</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Gift Commitment Name</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Gift Commitment Schedule Before Edit</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Gift Commitment Status</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Outreach Source Code</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Payment Instrument</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Payment Method</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Total Schedule Amount</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Transaction Amount</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Transaction Day</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e241 ">Transaction Interval</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121324e244 ">Edit Access field permissions</td>

          </tr>
        </tbody>
      </table>