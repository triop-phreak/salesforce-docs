---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5193632478cc4b43e9d4a8cce56dd9d893460a7fe31f83fa445bdac6e5f0e4ef
title: Enable Data Governance Permissions for Consumption Forecasting Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_forecasts_consump_enable_data_governance_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_forecasts_consump_enable_data_governance_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 806379db54cd3317eb6fd8d6385f2e5de2daadf6c3c238b71d2db5d296814747
description: To use Data 360 Data Governance features for Consumption Forecasting, you need to grant access to the impacted objects according to an access policy.
products:
  - Sales Cloud
release: "264"
---
# Enable Data Governance Permissions for Consumption Forecasting Objects

To use Data 360 Data Governance features for Consumption Forecasting, you need to grant access to the impacted objects according to an access policy.

### Required Editions

You can select from either attribute-based access control (ABAC) or role-based access control (RBAC). This allows you to have more granular control over your users access to data. Follow instructions in [Grant Access to Data Cloud Objects](http://sfdc.co/dc-objects) to assign these objects to an available policy.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> with Sales, and in <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

## Associated Data 360 Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23831e71">Object TYpe</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23831e74">Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object TYpe" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d23831e71 ">Data Lake Objects (DLOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23831e74 ">FrcstCustmzAdjustment</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23831e74 ">FrcstCustmzOwnerAdjustment</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23831e74 ">Period</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23831e74 ">User</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23831e74 ">UserRole</td>

          </tr>
          <tr class="">
            <td data-label="Object TYpe" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d23831e71 ">Data Model Objects (DMOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23831e74 ">Business Period</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23831e74 ">Forecast Item Manager Version Amount</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23831e74 ">Forecast Item Owner Version Amount</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23831e74 ">User</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23831e74 ">User Role </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects according to [Grant Access to Data Cloud Objects](http://sfdc.co/dc-objects). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note Data 360 governance features are enabled by default for new orgs. Review [Data Governance Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_before_you_begin_data_gov.htm&type=5&language=en_US) to learn about data spaces, permission sets, and access policies.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note Data 360 governance features are enabled by default for new orgs, but you must create policies to grant data access. Create an Allow All policy if granular control isn’t needed. In existing orgs, Data 360 includes a day zero Allow All policy out of the box to preserve access based on current permission sets and data space mappings. Review[Data Governance Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_before_you_begin_data_gov.htm&type=5&language=en_US) to learn about data spaces, permission sets, and access policies.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note Data masking policies and behaviors can be impacted by custom org configuration, customization, and existing policies. Learn more in [Data Governance Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_before_you_begin_data_gov.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note Custom org configurations, customizations, and existing policies can impact data masking policies and behavior. Learn more in [Data Governance Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_before_you_begin_data_gov.htm&type=5&language=en_US).

For more details, see

[Data Governance in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_gov_capabilities.htm&language=en_US)

.