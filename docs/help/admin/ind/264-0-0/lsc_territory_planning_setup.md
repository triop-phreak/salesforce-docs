---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76dd12623de2744145ba92d06f728945eddc174e2c8c2b2ded630e9de902148d
title: Set Up Territory Planning for Life Sciences Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_territory_planning_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_territory_planning_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0ab22f46469f578b0eefca9baf0788f7d90b3e58e9b42edc7e477ebc93fdb3d
description: Set up Territory Planning in sequence so that each configuration step has the required data and records. The process prepares Salesforce, generates planning data, defines segmentation and assignment rules, schedules processing, and verifies the output.
products:
  - Life Sciences
release: "264"
---
# Set Up Territory Planning for Life Sciences Cloud

Set up Territory Planning in sequence so that each configuration step has the required data and records. The process prepares Salesforce, generates planning data, defines segmentation and assignment rules, schedules processing, and verifies the output.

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

- **[Create and Activate a Territory Model](https://help.salesforce.com/s/articleView?id=ind.lsc_territory_planning_create_and_activate_territory_model.htm&release=264.0.0&type=5)**  
    Create the territory model and hierarchy that your planning alignment imports.
- **[Create the CRM Analytics Dataset for Territory Planning](https://help.salesforce.com/s/articleView?id=ind.lsc_territory_planning_create_crm_dataset.htm&release=264.0.0&type=5)**  
    Create a dataset by cloning the Create CRMA Dataset for Life Sciences Cloud Territory Planning Data Processing Engine (DPE) template.
- **[Configure Sales Planning Data and Segments](https://help.salesforce.com/s/articleView?id=ind.lsc_territory_planning_configure_sales_planning_data_and_segments.htm&release=264.0.0&type=5)**  
    Add CRM Analytics dataset to Salesforce Sales Planning to enable territory and segment planning. Configure required record key definitions, map visible fields, and apply segment filters using direct operators like Equals and Contains.
- **[Configure Territory Planning Alignments and Rules](https://help.salesforce.com/s/articleView?id=ind.lsc_configure_territory_planning_alignments_and_rules.htm&release=264.0.0&type=5)**  
    Create alignments from Sales Planning segments, import the active territory model, and define how accounts and users qualify for each area.
- **[Configure and Schedule Territory Planning Rules Execution](https://help.salesforce.com/s/articleView?id=ind.lsc_territory_planning_configure_and_schedule_rules_execution.htm&release=264.0.0&type=5)**  
    Set up the scheduled flow that refreshes planning data and creates territory associations.