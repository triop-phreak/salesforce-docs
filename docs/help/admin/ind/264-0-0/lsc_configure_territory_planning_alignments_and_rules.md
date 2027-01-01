---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca4c4c8740480d843e481145ef79c5890c149b21c9a75fba5556b197f372d598
title: Configure Territory Planning Alignments and Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_configure_territory_planning_alignments_and_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_configure_territory_planning_alignments_and_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78633a894d0effd8f83406cecb37ed4d433b426fa646951af4029e13fba35355
description: Create alignments from Sales Planning segments, import the active territory model, and define how accounts and users qualify for each area.
products:
  - Life Sciences
release: "264"
---
# Configure Territory Planning Alignments and Rules

Create alignments from Sales Planning segments, import the active territory model, and define how accounts and users qualify for each area.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences
                Cloud, the Life Sciences Customer Engagement managed package, and these add-on licenses.</p>
              <ul>
                <li>Life Sciences Cloud for Customer Engagement</li>

                <li>AnalyticsQueryServiceForSalesPlanning</li>

                <li>SalesPlanning</li>

                <li>SonicEmbeddedStoreBase</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Start territory carving or add alignments from a segment. See [Plan Territories from Segments](https://help.salesforce.com/s/articleView?id=sales.segmentation_territories_live_data.htm&type=5&language=en_US). Make sure that you plan territories with a live dataset and not a copied dataset.
2. In the Alignment Builder, import the territory model. See [Importing Data for Planning Territories](https://help.salesforce.com/s/articleView?id=sales.territory_planning_data_import.htm&type=5&language=en_US).
3. Add territory boundary for the alignment. See [Add Boundary Attributes to Alignments](https://help.salesforce.com/s/articleView?id=sales.territory_planning_maintain_alignments_with_csv_territory_boundaries.htm&type=5&language=en_US).
4. Assign area to the containers created by the boundary geo fields. See [Add Area Attributes to Alignments](https://help.salesforce.com/s/articleView?id=sales.territory_planning_maintain_alignments_with_csv_area.htm&type=5&language=en_US).
5. Add area-specific assignment rules to refine the account records that match each container. See [Assign Units Based on Rules That You Define](https://help.salesforce.com/s/articleView?id=sales.territory_planning_design_assignment_rules_criteria.htm&type=5&language=en_US).
6. Add an owner and users to each area. See [Assign Users and Roles to Salesforce Territories](https://help.salesforce.com/s/articleView?id=sales.territory_planning_maintain_roles.htm&type=5&language=en_US).