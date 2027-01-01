---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fab9d6e8cc462e1f1d26aaedca357c02b9271e2f6481ab69c22b7e76ef60e85c
title: Validate Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_validate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_validate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47a7659d8ad97e62935cd6398082ff85394716dfefc3a3c5cdecfd26db85c418
description: If a hierarchy is valid, it indicates that the structure has passed all integrity checks and is ready for production use. The valid status controls visibility and data integrity as the hierarchy evolves. To enable viewing and subsequent updates to a hierarchy, validate it.
products:
  - Financial Services
release: "264"
---
# Validate Flexible Hierarchies

If a hierarchy is valid, it indicates that the structure has passed all integrity checks and is ready for production use. The valid status controls visibility and data integrity as the hierarchy evolves. To enable viewing and subsequent updates to a hierarchy, validate it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d328915e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d328915e68 ">To validate hierarchies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d328915e68 ">Flexible Hierarchy Admin</td>

          </tr>
        </tbody>
      </table>

When you use the UI-based hierarchy builder to create a hierarchy, its status is set to Valid by default. Because the system performs real-time validation every time a new node is added, and the structure is constantly verified for consistency. If a hierarchy's status is set to Valid:

- It’s visible to end users in both Grid and Graph views.
- It’s ready to be used for reporting or business processes.

You can validate a hierarchy manually on a record page, or in bulk from the List View page, or externally through the Public API.

Validation is performed asynchronously in the background, creates a job, and sends an email upon completion. During validation, hierarchies are locked for editing. All validation errors are updated in the Validation Error field of the corresponding flexible hierarchy record page.

1. To validate a hierarchy from the record page:
    1. From the App Launcher, find and select **Flexible Hierarchies**.
    2. Click and open a flexible hierarchy record page.
    3. From the quick action menu, select **Validate**.
2. To validate hierarchies in bulk:
    1. From the App Launcher, find and select **Flexible Hierarchies**.
    2. Click **Validate**.
3. To validate hierarchies by using API, use the [Flexible Hierarchies Bulk Validation](https://developer.salesforce.com/docs/atlas.en-us.260.0.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/connect_resources_flexible_hierarchy_bulk_validate.htm) endpoint.
4. [Review validation errors and download a detailed error report](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_download_error_report.htm&language=en_US).
    
    For more information on validation errors and recommended actions to resolve them, see [Validation Errors for Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_validation_errors.htm&language=en_US).