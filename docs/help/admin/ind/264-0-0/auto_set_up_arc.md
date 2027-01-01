---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a592785cc62f2d93ff2ce77b3ae72e206bd259ec334ba5f3a06de34eefa238a
title: Set Up the Actionable Relationship Center for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_set_up_arc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_set_up_arc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 874f3d272e590d427e13bf45ad990cfbab87288a33c5eba26af195829d6b999f
description: Create Actionable Relationship Center (ARC) relationship graphs to show information on a specific object from related records on an interactive visual map. Design the graphs in Setup and to form relationships between parent and child objects, peer objects, and related objects for the parent object. Use Lightning App Builder to add the graphs to pages such as Account or Vehicle.
products:
  - Automotive
release: "264"
---
# Set Up the Actionable Relationship Center for Automotive Cloud

Create Actionable Relationship Center (ARC) relationship graphs to show information on a specific object from related records on an interactive visual map. Design the graphs in Setup and to form relationships between parent and child objects, peer objects, and related objects for the parent object. Use Lightning App Builder to add the graphs to pages such as Account or Vehicle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136374e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136374e63 ">To configure Actionable Relationship Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136374e63 ">Automotive Foundation User permission set and System Administrator profile.</td>

          </tr>
        </tbody>
      </table>

1. Enable Topics for objects such as Lead, and Vehicle and assign the topic permissions to required profiles. See [Create a Relationship Graph in ARC](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_arc_create_relationship_graph.htm).
2. Add peer objects to a relationship graph. See [Add Peer Objects to an ARC Relationship Graph](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_arc_admin_add_peer_object.htm).
3. Show child records on a relationship graph. See [Configure Show Child Records on an ARC Relationship Graph](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_arc_configure_show_child_records.htm).
4. Consolidate duplicate records across objects. See [Consolidate Duplicate Records](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_arc_duplicate_records.htm).
5. Add ARC components to record pages. See [Customize Record Pages using ARC Components](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_arc_customize_pages_arc_components.htm).