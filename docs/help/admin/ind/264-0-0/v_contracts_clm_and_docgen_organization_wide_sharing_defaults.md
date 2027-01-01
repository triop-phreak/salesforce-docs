---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75a62584d77452ed157f7561705b7d8ffbe32bf7afd199a63aec4805e50426e4
title: CLM and DocGen Organization-Wide Sharing Defaults
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clm_and_docgen_organization_wide_sharing_defaults.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_organization_wide_sharing_defaults.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96754bdc8dca1fdb1dd6d891171a935edf64b0f6ba571b86687d5162d71ba68d
description: You can define the default access level for an object’s records with organization-wide sharing settings. Organization-wide sharing settings can be set separately for custom objects and some standard objects. You can set different levels of access for internal and external users for CLM and DocGen.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLM and DocGen Organization-Wide Sharing Defaults

You can define the default access level for an object’s records with organization-wide sharing settings. Organization-wide sharing settings can be set separately for custom objects and some standard objects. You can set different levels of access for internal and external users for CLM and DocGen.

Internal organization-wide sharing defaults set the baseline access for your internal users, such as CLM Administrator, CLM User, and DocGen Designer. You can set the defaults at the object level.

External organization-wide defaults provide separate organization-wide defaults for internal and external users such as Digital Experience Partner and Digital Experience Customer. They simplify your sharing rules configuration and improve recalculation performance. You can also easily see which information is being shared to external users.

Here are the recommended Organization-Wide Sharing Defaults for CLM and DocGen:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51148e38">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51148e43">
              <p style="margin-bottom:0;">Default Internal Access</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51148e48">
              <p style="margin-bottom:0;">Default External Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e38 ">
              <p style="margin-bottom:0;">Contract Type</p>
            </td>
            <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e43 ">
              <p style="margin-bottom:0;">Public Read-Only</p>
            </td>
            <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e48 ">
              <p style="margin-bottom:0;">Private</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e38 ">
              <p style="margin-bottom:0;">Vlocity Action</p>
            </td>
            <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e43 ">
              <p style="margin-bottom:0;">Public Read-Only</p>
            </td>
            <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e48 ">
              <p style="margin-bottom:0;">Private</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e38 ">
              <p style="margin-bottom:0;">Vlocity Card (if required)</p>
            </td>
            <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e43 ">
              <p style="margin-bottom:0;">Public Read-Only</p>
            </td>
            <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e48 ">
              <p style="margin-bottom:0;">Private</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e38 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Bundle (if required)</p>
            </td>
            <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e43 ">
              <p style="margin-bottom:0;">Public Read-Only</p>
            </td>
            <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e48 ">
              <p style="margin-bottom:0;">Private</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e38 ">
              <p style="margin-bottom:0;">Vlocity Omniscript (if required)</p>
            </td>
            <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e43 ">
              <p style="margin-bottom:0;">Public Read-Only</p>
            </td>
            <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e48 ">
              <p style="margin-bottom:0;">Private</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e38 ">
              <p style="margin-bottom:0;">Vlocity State Model</p>
            </td>
            <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e43 ">
              <p style="margin-bottom:0;">Public Read-Only</p>
            </td>
            <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e48 ">
              <p style="margin-bottom:0;">Private</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e38 ">
              <p style="margin-bottom:0;">Vlocity UI Layout</p>
            </td>
            <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e43 ">
              <p style="margin-bottom:0;">Public Read-Only</p>
            </td>
            <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e48 ">
              <p style="margin-bottom:0;">Private</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e38 ">
              <p style="margin-bottom:0;">Vlocity UI Template</p>
            </td>
            <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e43 ">
              <p style="margin-bottom:0;">Public Read-Only</p>
            </td>
            <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d51148e48 ">
              <p style="margin-bottom:0;">Private</p>
            </td>
          </tr>
        </tbody>
      </table>

## See Also

[Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleview?id=platform.security_sharing_owd_about.htm&type=5)

[Sharing Settings](https://help.salesforce.com/s/articleview?id=platform.managing_the_sharing_model.htm&type=5)