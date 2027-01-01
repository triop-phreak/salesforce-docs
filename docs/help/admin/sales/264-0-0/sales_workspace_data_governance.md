---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 015197f72ec51e11c428374487bde3bed3d6cc7283f7a9a5371433c01833a1da
title: Enable Data Governance Permissions for Sales Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_workspace_data_governance.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_workspace_data_governance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df3763dce5e5a69667290b87a520d473a8e553bed34d8ad5a6a4b980daaf3537
description: To use Data 360 Data Governance features for Sales Workspace, you need to grant access to the impacted objects according to an access policy.
products:
  - Sales Cloud
release: "264"
---
# Enable Data Governance Permissions for Sales Workspace

To use Data 360 Data Governance features for Sales Workspace, you need to grant access to the impacted objects according to an access policy.

### Required Editions

Select from either attribute-based access control (ABAC) or role-based access control (RBAC) for more granular control over users' access to data. Follow instructions in [Grant Access to Data Cloud Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US) to assign these objects to an available policy.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> editions with the Sales Foundation add-on.</td></tr></tbody></table>

## Associated Data 360 Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78341e79">Object TYpe</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78341e82">Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object TYpe" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d78341e79 ">Data Lake Objects (DLOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Lead</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">OpportunityHistory</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Forecasting Fact</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Forecasting Item</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Business Period</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">User</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Account</td>

          </tr>
          <tr class="">
            <td data-label="Object TYpe" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d78341e79 ">Data Model Objects (DMOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Opportunity History</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Lead</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Forecasting Fact</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Forecasting Item</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Business Period</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">User</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78341e82 ">Account</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, grant access to objects in each data space. Object names in non-default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Data 360 governance features are enabled by default for new orgs, but you must create policies to grant data access. Create an Allow All policy if granular control isn’t needed. In existing orgs, Data 360 includes a day zero Allow All policy out of the box to preserve access based on current permission sets and data space mappings. Review[Data Governance Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_before_you_begin_data_gov.htm&type=5&language=en_US) to learn about data spaces, permission sets, and access policies.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Custom org configurations, customizations, and existing policies can impact data masking policies and behavior. Learn more in [Data Governance Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_before_you_begin_data_gov.htm&language=en_US).

For more details, see

[Data Governance in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_gov_capabilities.htm&language=en_US).