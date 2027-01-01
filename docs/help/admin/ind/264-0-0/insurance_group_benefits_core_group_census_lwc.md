---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6c805365a5a8e8a390281fd854f25250dfedf07f5e819c01537d42d3429d915
title: Add the Insurance Group Census Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_group_census_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_group_census_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e85cccbf54b9c05a3c6c809041309517cec2d5b1b9302bd8ff09982de0ef013b
description: The Insurance Group Census Lightning web component gives users a straightforward way to incorporate census data into group census. After a Salesforce admin configures the component and incorporates it into workflows, insurance carrier administrators and brokers upload census data and fix data exceptions.
products:
  - Insurance
release: "264"
---
# Add the Insurance Group Census Lightning Web Component

The Insurance Group Census Lightning web component gives users a straightforward way to incorporate census data into group census. After a Salesforce admin configures the component and incorporates it into workflows, insurance carrier administrators and brokers upload census data and fix data exceptions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d351264e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e70 ">To add a lightning web component</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e70 ">Digital Insurance Group Census Quote Contract Management, Digital Insurance Group
              Enrollment, Digital Insurance Group Census Management Customer Community, Digita lInsurance
              Group Enrollment Customer Community, Digital Insurance Group Census Quote Contract
              Management Partner Community, and Digital Insurance Group Enrollment Partner
              Community</td>

          </tr>
        </tbody>
      </table>

1. From the Group Census record details page, go to Setup and select **Edit Page**.
2. In the Lightning App Builder, add a new custom tab and give it a descriptive label. For example, Census Data.
3. Drag the Insurance Group Census component onto the new tab in the page layout.
4. Specify input parameters for the Insurance Group Census Lightning web component properties.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d351264e136">Input property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d351264e139">purpose</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d351264e142">default value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Input property" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e136 ">Census Members List Columns</td>

                <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e139 ">Specifies the list of group census member standard or custom fields to show in the
                  grid used for censusType Quote.</td>

                <td data-label="default value" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e142 ">Name, FirstName, Lastname, Birth Date, Gender , Status</td>

              </tr>
              <tr class="">
                <td data-label="Input property" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e136 ">Census Members List Columns for Enrollment Census</td>

                <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e139 ">Specifies the list of group census member standard or custom fields to show in the
                  grid. censusType Enrollment</td>

                <td data-label="default value" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e142 ">
                  <p>Name, FirstName, Lastname, Group Class, Enrollment, Status</p>
                  <p style="margin-bottom:0;">Enrollment
                    (shows the select root plans)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Input property" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e136 ">Matching Keys for Duplicate Detection</td>

                <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e139 ">Specifies the list of group census member fields to be used for duplicate detection
                  along with First Name, Last Name and Association With Primary Member.</td>

                <td data-label="default value" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e142 ">FirstName, Lastname, GroupCensusId, AssociationWithPrimaryMbr</td>

              </tr>
              <tr class="">
                <td data-label="Input property" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e136 ">Census Members List Details for Side Panel</td>

                <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e139 ">Specifies the list of group census member fields on the side panel.</td>

                <td data-label="default value" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e142 ">Shows all the fields by default and if selections are made only selected fields will
                  show</td>

              </tr>
              <tr class="">
                <td data-label="Input property" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e136 ">Batch Job Name</td>

                <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e139 ">The batch job definition name that's used to execute a custom process flow for
                  census with Quoting census type.</td>

                <td data-label="default value" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e142 ">NA</td>

              </tr>
              <tr class="">
                <td data-label="Input property" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e136 ">Batch Job Name for Enrollment Census</td>

                <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e139 ">The batch job definition name that's used to execute a custom process flow for
                  census with Enrollment census type.</td>

                <td data-label="default value" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e142 ">NA</td>

              </tr>
              <tr class="">
                <td data-label="Input property" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e136 ">Batch Size for Upload Census Data without Plans</td>

                <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e139 ">Maximum members without plan information to process for each batch from the CSV
                  file.</td>

                <td data-label="default value" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e142 ">2000</td>

              </tr>
              <tr class="">
                <td data-label="Input property" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e136 ">Chunk Size for Upload Census Data With Plans</td>

                <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e139 ">Maximum members with plan information to process for each batch from the CSV
                  file.</td>

                <td data-label="default value" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e142 ">25</td>

              </tr>
              <tr class="">
                <td data-label="Input property" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e136 ">Execute Configuration Rules</td>

                <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e139 ">Runs configuration rules when this option is checked.</td>

                <td data-label="default value" class="slds-cell-wrap" style="vertical-align:top;" headers="d351264e142 ">False</td>

              </tr>
            </tbody>
          </table>
5. Save your changes.

Administrators and brokers can now use the component to upload census files and review results.