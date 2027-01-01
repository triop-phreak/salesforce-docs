---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db4ed3fb2bc888dedc665c01867ae9385d2327ffe1a439283747c6fd8e426f72
title: Manage Design Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/manage-design-registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.manage-design-registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efa34305c620b9650c1b898e8fc3ce1a66939bc71c761b4dc9cdb31d68ab3094
description: Streamline multi-partner design registrations by capturing submissions, managing approvals at line-item level, and ensuring accurate partner tracking. Enhance transparency, improve resource allocation, and safeguard partner interests, ultimately driving revenue growth and effective collaboration across your channel ecosystem.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Manage Design Registration

Streamline multi-partner design registrations by capturing submissions, managing approvals at line-item level, and ensuring accurate partner tracking. Enhance transparency, improve resource allocation, and safeguard partner interests, ultimately driving revenue growth and effective collaboration across your channel ecosystem.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with the Design Registration add on.</td></tr></tbody></table>

#### See Also

- [Create Approval Workflows for Deal Registration](https://help.salesforce.com/s/articleView?id=experience.networks_deal_reg_approval_process.htm&language=en_US)
- [Actionable Relationship Center (ARC)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_overview.htm&language=en_US)

## Add the Design Registration Flow Component

1. Create a Partner Site using the Partner Central Template
2. In the Partner Site, go to **Components** > **Flow**.
3. Add the Design Registration flow as a component.
    
    See [Design Registration Flow](https://help.salesforce.com/s/articleView?id=xcloud.design-registrtion-flow.htm&release=264.0.0&type=5 "Enable partners to submit new design registrations efficiently, while making sure that all relevant records, such as indirect deal partners and product line items, are captured accurately.")

## Set Up Design Registration Processes

1. Configure the Leads object to ensure Design Registration records include appropriate fields.
2. Create a process to define design registration stages.
3. Modify Lead Status values such as New, Submitted, Approved, Rejected.

## Create Lead Record Types for Design Registration

1. Create a Lead Record Type for registered designs.
2. Assign to appropriate partner and channel manager profiles.
3. Edit Lead Source picklist values to include Registered Design.

## Modify the Design Registration Flow

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16214e202">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16214e202 ">To create open, edit, or create a flow</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16214e202 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

1. Open the Flow Builder: In Salesforce Setup, go to **Flows** in the Quick Find box.
2. Open the Design Registration flow from the list of flows.
3. Configure the Get Records Element where the Lead Record Type is Registered Design
4. Update the Lead record with the corresponding record type ID
5. Save and **Activate** the flow.
    
    See [Design Registration Flow](https://help.salesforce.com/s/articleView?id=xcloud.design-registrtion-flow.htm&release=264.0.0&type=5 "Enable partners to submit new design registrations efficiently, while making sure that all relevant records, such as indirect deal partners and product line items, are captured accurately.")

### Create Approval Workflows

Approval workflows allow submitted designs to be reviewed, approved, or rejected by channel managers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16214e304">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16214e304 ">To create processes</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16214e304 ">Customize Application</td>

              </tr>
            </tbody>
          </table>

[Create Approval workflows](https://help.salesforce.com/s/articleView?id=experience.networks_deal_reg_approval_process.htm&type=5&language=en_US) to allow Channel Managers to review and then approve or reject the designs.

## Create Account Account Relationships in Account Relationship Center (ARC)

Visualize and manage multi-tier partner hierarchies using ARC to support accurate deal mapping in design registration workflows. Enable channel managers to clearly map and associate submitted designs to the correct partner accounts. Support downstream processes like deal approvals, opportunity creation, and incentive tracking by providing a structured view of partner ecosystems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16214e363">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16214e363 ">To create ARC graphs</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16214e363 ">Industries ARC Platform License</td>

            </tr>
          </tbody>
        </table>

1. Go to **Setup** > **Actionable Relationship Center.**
2. Create a new relationship graph using the default template for Account Account Relationships or Deal Partners.
    
    - Account Account Relationships template shows related accounts for a specific account up to five hierarchy levels.
    - Deal Partners template shows the deal partners involved in a specific opportunity.
3. Add relevant account nodes and define relationship roles (such as Distributor → Reseller).
4. Save and validate the graph.