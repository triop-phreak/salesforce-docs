---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 538b17cc34fdf826fd08f0a86cae119679e9ef3b8a891a9ee21260b563cfbe52
title: Create an Actionable Relationship Center Graph for Vehicles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_arc_vehicle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_arc_vehicle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d08fc5993019cbec02789ccd82767b00d4a8664d7cf1613d4347a21e330855e
description: Show information about all stakeholders, vehicle definitions, and assets on a visual graph for Vehicle records. Configure an Actionable Relationship Center (ARC) Graph with information that’s relevant for sales dealers, service technicians, and agents looking at Vehicle records.
products:
  - Automotive
release: "264"
---
# Create an Actionable Relationship Center Graph for Vehicles

Show information about all stakeholders, vehicle definitions, and assets on a visual graph for Vehicle records. Configure an Actionable Relationship Center (ARC) Graph with information that’s relevant for sales dealers, service technicians, and agents looking at Vehicle records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128791e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128791e63 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128791e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Here we show you how to create an ARC relationship graph with multiple related objects from Vehicle and display the graph on a Vehicle record. You can add other objects and fields as per your company’s requirements. For example, you can follow these steps to create a similar relationship graph on Account and show information that’s derived from assets, business profiles, contacts, vehicles, and party relationship groups.

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph**.
3. Select a graph template and click **Create Graph**.
    
    Select **Custom Templates** to create your template, or select **Installed Templates** to use a template created by a third party.
4. Configure the graph properties:
    
    1. Enter a label, for example, Vehicle Relationships, and a unique developer name.
        
        When you add the ARC Relationship Graph component to a record page, the label displays in the list of available graphs.
    2. Click the root node on the graph and complete the root node fields on the Properties tab:
    
    - Object: Vehicle
    - Sort By: Last Modified Date Descending
    - Node Configuration: Use As Default
5. To add child nodes to the relationship graph, click the plus icon below the root node.
6. Configure the child object:
    
    1. Complete the child node fields on the Properties tab:
    
    - Object: Asset
    - Relationship Type: One-to-Many
    - Parent Node Lookup Field: Vehicle
    - Sort By: Last Modified Date Descending
7. To add another child node to the relationship graph, click the plus icon below the root node.
8. Configure the child object:
    
    1. Complete the child node fields on the Properties tab:
    
    - Object: Account
    - Relationship Type: Many-to-Many
    - Junction Object: Asset Account Participant
    - Parent Node Lookup Field: Vehicle
    - Object Lookup Field: Account
    - Sort By: Account Name Ascending
    
    1. Complete the child node fields on the Display tab:
    
    - Label: Accounts
    - Show Field: Account Name
9. To add another child node to the relationship graph, click the plus icon below the root node.
10. Configure the child object:
    
    1. Complete the child node fields on the Properties tab:
    
    - Object: Product
    - Relationship Type: Many-to-Many
    - Junction Object: Asset
    - Parent Node Lookup Field: Vehicle
    - Object Lookup Field: Product
    - Sort By: Last Modified Date Descending
    
    1. Complete the child node fields on the Display tab:
    
    - Label: Products
    - Show Field: Make Name
    - Show Field: Vehicle Trim Type
11. To add a child node below an existing child node, click the plus icon below the existing child node.
    
    For example, click the plus icon below the Account node to add a child node.
12. Configure the child object:
    
    1. Complete the child node fields on the Properties tab:
    
    - Object: Party Relationship Group
    - Relationship Type: One-to-Many
    - Parent Node Lookup Field: Account
    - Sort By: Last Modified Date Descending
    
    1. Complete the child node fields on the Display tab:
    
    - Label: Party Relationship Groups
    - Show Field: Name
    - Show Field: Category
    - Show Field: Lifetime Vehicle Purchase Value
    - Show Field: Lifetime Vehicle Purchase Count
13. Save your changes.
    
    ![ARC graph for Vehicle configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_arc_vehicle_config.png)

Add the ARC Relationship Graph component to a Vehicle record page layout and assign the page layout to users who an view the information you configured.

#### See Also

- [_Salesforce Help_: Explore the Actionable Relationship Center on Vehicle](https://help.salesforce.com/s/articleView?id=ind.auto_arc_vehicle_user.htm&release=264.0.0&type=5 "Explore relationships on an Actionable Relationship Center (ARC) relationship graph to get a single, unified view of records associated with a vehicle.")