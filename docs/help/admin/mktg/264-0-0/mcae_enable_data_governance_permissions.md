---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a6aad3bf2b43eab7dad109e69f4bed993222b769053af5b6452047057aee9bd
title: Enable Data Governance Permissions for Marketing Cloud Account Engagement Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_enable_data_governance_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_enable_data_governance_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e36da9d4ec8400e45ad90ab9bd91304d4143e57eae3e0f7e4d3c06fe90dc6b2a
description: To use Data 360 Data Governance features for Account Engagement, grant access to these impacted objects according to an access policy.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enable Data Governance Permissions for Marketing Cloud Account Engagement Objects

To use Data 360 Data Governance features for Account Engagement, grant access to these impacted objects according to an access policy.

You can select from either attribute-based access control (ABAC) or role-based access control (RBAC). These controls allow more granular control over your users' access to data. To find out how to assign these objects to an available policy, see [Assign Data Access](http://sfdc.co/dc-objects).

## Associated Data 360 Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33270e63">Object TYpe</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33270e66">Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object TYpe" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d33270e63 ">Data Lake Objects (DLOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">CustomUrlActivity</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">EmailActivity</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">FormActivity</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">FormHandlerActivity</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">Landing Page</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">ListEmail</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">MarketingForm</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">MarketingLink</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">WebPageActivity</td>

          </tr>
          <tr class="">
            <td data-label="Object TYpe" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d33270e63 ">Data Model Objects (DMOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">BulkEmailMessage</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">DigitalContent</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">EmailEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">WebsiteEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33270e66 ">WebsitePublication</td>

          </tr>
        </tbody>
      </table>

If you have multiple data spaces, you must grant access to these objects in each data space. Object names in non-default data spaces follow this convention: <DataSpace Prefix>\_<Object Name>.