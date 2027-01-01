---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8afc6607963f9f0688f905cd5a43dfd8dff85bc752eba5cf015bf64df4dacd3f
title: Allocations and Considerations for Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_allocations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_allocations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ccccfa0507c1f3e0258612f46d7d46f757abfac7a3e25fd10589a26a9948c9a
description: Plan your territories with consideration to available allocations and potential performance impact during assignment and rules processing in Sales Territories.
products:
  - Sales Cloud
release: "264"
---
# Allocations and Considerations for Territories

Plan your territories with consideration to available allocations and potential performance impact during assignment and rules processing in Sales Territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

## Allocations for Territory Models and Territories

Allocations for each territory model include up to 1,000 territories. But if you require more, Salesforce Customer Support can increase your allocations depending on your Salesforce edition.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:68.29268292682927%">
          <col style="width:15.24390243902439%">
          <col style="width:16.463414634146343%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25032e69">Salesforce Edition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25032e71">Allocated Territory Models</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25032e73">Maximum Territories per Model</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d25032e69 ">Developer</td>
            <td data-label="Allocated Territory Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d25032e71 ">4</td>
            <td data-label="Maximum Territories per Model" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d25032e73 ">1,000</td>
          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d25032e69 ">Enterprise</td>
            <td data-label="Allocated Territory Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d25032e71 ">2</td>
          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d25032e69 ">Performance</td>
            <td data-label="Allocated Territory Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d25032e71 ">4</td>
            <td data-label="Maximum Territories per Model" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d25032e73 ">99,999</td>
          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d25032e69 ">Unlimited</td>
            <td data-label="Allocated Territory Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d25032e71 ">4</td>
          </tr>
        </tbody>
      </table>

Requests for more than 20,000 territories per model are subject to approval.

## Allocations for Assignment Rules and User Assignments

 
| Territory Component | Allocation |
| --- | --- |
| Assignment rules for each territory | 15 |
| Assigned users for each territory | 1,950 |

## Performance Considerations

To avoid performance problems, consider managing these conditions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.97402597402597%">
          <col style="width:74.02597402597402%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25032e161">Condition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25032e163">Ways to Optimize Performance</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d25032e161 ">Individual team members assigned to high volumes of territories</td>
            <td data-label="Ways to Optimize Performance" class="slds-cell-wrap" style="vertical-align:top;" headers="d25032e163 ">
              <p>If your sales team includes reps assigned to high volumes of territories, it’s
                possible to notice slow performance during assignment and rules processing. If you encounter
                problems, consider these options.</p>
              <ul>
                <li>Reduce team member assignments to fewer territories. Or assign team members to higher
                  levels in the territory hierarchy, which can reduce the volume of their assigned
                  territories.</li>
                <li>Defer group membership calculations during assignment and rules processing.</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d25032e161 ">High-volume user assignments to territories</td>
            <td data-label="Ways to Optimize Performance" class="slds-cell-wrap" style="vertical-align:top;" headers="d25032e163 ">While you can assign up to 1,950 users to a territory, these high-volume assignments
              can affect performance. Consider limiting user assignments to 300 per territory.</td>
          </tr>
        </tbody>
      </table>

#### See Also

- [Defer Group Membership Calculations](https://help.salesforce.com/s/articleView?id=platform.security_sharing_group_membership_calculations.htm&type=5&language=en_US)