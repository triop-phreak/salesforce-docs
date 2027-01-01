---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d165a2452073077ecb1876728f515011bd3f4e5b5b540bd95b2912712f214466
title: Create a Related Field in a Datasheet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_relationship_datasheet_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_relationship_datasheet_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a98b93b6c66ada86ccb54d895a5b3f6017a269ba319d583cece47ace3ac05b0f
description: In a Salesforce Spiff datasheet, add a related field that references data from a related object.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Related Field in a Datasheet

In a Salesforce Spiff datasheet, add a related field that references data from a related object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63463e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63463e77 ">To add a related field to a datasheet:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63463e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Designer Configuration: Manage</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a one-to-one relationship between data tables.
    
    See [Set Up a Data Relationship in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_relationship_create.htm&release=264.0.0&type=5 "To set up a relationship between two object data tables in Salesforce Spiff, select a field with a common value for both objects.").
2. In a datasheet, click the **+** icon on the blank column to add a field.
3. Search for the field on the relationship's target object.
    
    ![Add a related field to a datasheet.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_relationship_field.png)
    
    1. Enter the field name (1).
    2. In the window that opens, under the Fields from Relationship heading (2), select the related field that you want to add (3).
4. Enter a name for the related field and click **Insert**.

The datasheet shows a link icon on the added field. To view details about the relationship, hover over the link icon.

![Related field in the datasheet, showing the relationship details in a tooltip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_relationship_field_datasheet.png)