---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e2e40435d306affbd440e2efbc55ffb371088c2cb5e5934755ae624079c0415
title: Packaging Data 360 Enrichments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_packaging_data_cloud_enrichments.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_packaging_data_cloud_enrichments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0867196dfd1b24907b1a953d6de154b08182c0548beedd9bcf8b7225fd3623ab
description: Use second-generation managed packaging (2GP) to move Data 360 enrichments between orgs.
products:
  - Data 360
release: "264"
---
# Packaging Data 360 Enrichments

Use second-generation managed packaging (2GP) to move Data 360 enrichments between orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131018e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131018e69 ">To create packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131018e69 ">Create AppExchange Packages permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131018e69 ">To upload packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131018e69 ">Upload AppExchange Packages permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131018e69 ">To create a data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131018e69 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

You need a Salesforce developer edition org to create the package and a subscriber org to install it.

Using a first-generation managed package (1GP) to deploy direct DMO metadata has significant limitations. All dependencies must be included within a single package, meaning foundational CRM components, the `FieldSrcTrgtRelationship`, the data kit, and any CRM customizations that reference the relationship can't be split into separate packages. Currently, 1GP provides no way to control or sequence the order in which metadata is deployed in the target org during installation. As a result, if the package contains both the relationship metadata and a referencing customization (such as a page layout, Apex class, or Flow) the deployment may fail because we can't guarantee that the relationship is created before the customization. Due to these sequencing and dependency constraints, direct DMO packaging is not supported with 1GP managed packages and should instead be implemented using 2GP packaging, which allows dependencies to be split across packages and installed in a set order.

1. In your Salesforce DX project, create a scratch org to serve as the source of truth for package development.
2. In the scratch org, configure foundational CRM metadata such as custom objects and custom fields.
3. Configure your direct DMO relationship, which creates a `FieldSrcTrgtRelationship`.
4. Create a Data 360 data kit containing any custom Data 360 metadata you created.
5. Review and publish the data kit to ensure all required dependencies are included.
6. Retrieve the metadata for your CRM components, data kit, and relationship into the Salesforce DX project.
7. Create the first 2GP package, which contains foundational CRM metadata (custom objects, custom fields); the `FieldSrcTrgtRelationship` and custom lookup field for the relationship; and the data kit.
8. In the same scratch org, create additional CRM customizations (such as page layouts, Apex classes, or Flows) that reference the direct DMO relationship.
9. Retrieve these customizations into your project.
10. Create the second 2GP package, which contains CRM customizations that reference the direct DMO relationship.
11. Install both packages in sequence (first foundational, then customizations) to deploy direct DMO functionality in the target org.