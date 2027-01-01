---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53d1fb8ecd07d0e35ffe007b6b162a8179e834579e342374befc4c377f60bd5d
title: Data Portability for Grants Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_data_portability.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_data_portability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6226d8edee2137fda8c20862df0cdcdda52fc89ae209d1a28f7a4d630936f34c
description: Learn how to manage data portability in Grants Management.
products:
  - Nonprofit
release: "264"
---
# Data Portability for Grants Management

Learn how to manage data portability in Grants Management.

- **[Data Portability for Your Product](https://help.salesforce.com/s/articleView?id=sfdo.gm_data_portability.htm&release=264.0.0&type=5)**  
    Learn about data portability for Grants Management. When your constituents request it, prepare and pack up the data you've received from them so that you can work toward complying with GDPR data portability and export requirements. We offer the following examples of common requests and considerations to help you plan how best to honor constituent requests around data portability. These are only suggestions for your review, and not guaranteed steps for ensuring compliance with any legal rule.

## Data Portability for Your Product

Learn about data portability for Grants Management. When your constituents request it, prepare and pack up the data you've received from them so that you can work toward complying with GDPR data portability and export requirements. We offer the following examples of common requests and considerations to help you plan how best to honor constituent requests around data portability. These are only suggestions for your review, and not guaranteed steps for ensuring compliance with any legal rule.

Keep in mind that addressing constituent requests, including those provided for under the GDPR, can be challenging. A one-size-fits-all strategy may not always work, and you may need to adjust your approach when balancing organizational needs and legal obligations. For example, if exporting personal data to satisfy a GDPR data portability request may violate someone else’s rights, you might consider narrowing the fields in scope rather than exporting all data. If deleting personal data to satisfy a GDPR erasure request may conflict with other requirements around record preservation, you might consider anonymizing certain fields rather than wholesale deletion.

As always, there are pros and cons to each approach, including legal and business impacts and risks, and you are responsible for your own compliance obligations in your use of the Salesforce Services and Salesforce.org applications. You should work with your advisors, including legal counsel, to determine whether you are covered under a legal requirement, and come up with a compliance plan that’s best for your organization.

Salesforce resources:

- [Data Portability: Give Customers Their Data when They Want It](https://help.salesforce.com/articleview?id=data_portability.htm&type=5)
- [Export Backup Data](https://help.salesforce.com/articleview?id=admin_exportdata.htm&type=5)
- [Export results of SOQL query from workbench](https://help.salesforce.com/articleview?id=000205697&type=1)
- [Export Data with Data Loader](https://developer.salesforce.com/docs/atlas.en-us.208.0.dataloader.meta/dataloader/exporting_data.htm)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_important.png)

Important Remember to review both Salesforce Platform documentation AND Salesforce.org product-specific documentation. In addition to the information in this table, review:

- [Data Export for Sales Cloud](https://help.salesforce.com/articleview?id=data_portability_sales.htm&type=5)
- [Data Export for Salesforce Platform](https://help.salesforce.com/articleview?id=data_portability_platform.htm&type=5)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13645e141">Common Constituent Request</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13645e144">Actions to Consider</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13645e147">Things to Consider</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d13645e141 ">A grantseeker is moving out of state and won’t be applying to future grants. They want to take their information with them.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d13645e144 ">
                <a href="https://help.salesforce.com/articleview?id=exporting_data.htm&amp;type=5&amp;language=en_us" target="_blank">Export Data</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d13645e147 ">
                <p>Personal data can exist in many different records and fields.</p>
                <p>Consider exporting these records and fields for your client:</p>
                <ul>
                  <li>
                    <p>Contact</p>
                  </li>

                  <li>
                    <p>Tasks</p>
                  </li>

                  <li>
                    <p>Calendar events</p>
                  </li>

                  <li>
                    <p>Personal data in unindexed, free-text fields</p>
                  </li>

                </ul>
                <p>You can find personal data in unindexed fields by exporting the data, and then searching for the information.</p>
                <p>You may also consider exporting:</p>
                <ul>
                  <li>
                    <p>Funding Program</p>
                  </li>

                  <li>
                    <p>Funding Request</p>
                  </li>

                  <li>
                    <p>Funding Request Role</p>
                  </li>

                  <li>
                    <p>Requirement</p>
                  </li>

                  <li>
                    <p>Disbursement</p>
                  </li>

                </ul>
                <p>The export file should be in a structured, commonly used, machine-readable format that is transferable, such as a .csv.</p>
                <p>And if that person no longer wants you to keep the personal data you’ve collected, you can delete it.</p>
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that constituent’s data from it, or log into the Sandbox and manually remove the data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d13645e141 ">
                <p>An employee is being assigned to a new position.</p>
                <p style="margin-bottom:0;">They ask for the personal data you collected from them.</p>
              </td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d13645e144 ">
                <a href="https://help.salesforce.com/articleview?id=exporting_data.htm&amp;type=5&amp;language=en_us" target="_blank">Export Data</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d13645e147 ">
                <p>Personal data can exist in many different records and fields.</p>
                <p>Consider exporting these records and fields for your constituent:</p>
                <ul>
                  <li>
                    <p>Contact</p>
                  </li>

                  <li>
                    <p>Tasks</p>
                  </li>

                  <li>
                    <p>Calendar events</p>
                  </li>

                  <li>
                    <p>Personal data in unindexed, free-text fields</p>
                  </li>

                </ul>
                <p>You can find personal data in unindexed fields by exporting the data, and then searching for the information.</p>
                <p>You may also consider exporting:</p>
                <ul>
                  <li>
                    <p>Funding Program</p>
                  </li>

                  <li>
                    <p>Funding Request</p>
                  </li>

                  <li>
                    <p>Funding Request Role</p>
                  </li>

                  <li>
                    <p>Requirement</p>
                  </li>

                  <li>
                    <p>Disbursement</p>
                  </li>

                </ul>
                <p>The export file should be in a structured, commonly used, machine-readable format that is transferable, such as a .csv.</p>
                <p>And if that person no longer wants you to keep the personal data you’ve collected, you can delete it.</p>
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that constituent’s data from it, or log into the Sandbox and manually remove the data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d13645e141 ">A grant has been fully disbursed and closed, and your organization no longer needs a grantee’s data. However, they asked that you keep their data because they’re involved in a legal proceeding that might require the data but does not want you to process the data.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d13645e144 ">
                <a href="https://help.salesforce.com/articleview?id=exporting_data.htm&amp;type=5&amp;language=en_us" target="_blank">Export Data</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d13645e147 ">
                <p>Personal data can exist in many different records and fields.</p>
                <p>Consider exporting these records and fields for your client:</p>
                <ul>
                  <li>
                    <p>Contact</p>
                  </li>

                  <li>
                    <p>Tasks</p>
                  </li>

                  <li>
                    <p>Calendar events</p>
                  </li>

                  <li>
                    <p>Personal data in unindexed, free-text fields</p>
                  </li>

                </ul>
                <p>You can find personal data in unindexed fields by exporting the data, and then searching for the information.</p>
                <p>You may also consider exporting:</p>
                <ul>
                  <li>
                    <p>Funding Program</p>
                  </li>

                  <li>
                    <p>Funding Request</p>
                  </li>

                  <li>
                    <p>Funding Request Role</p>
                  </li>

                  <li>
                    <p>Requirement</p>
                  </li>

                  <li>
                    <p>Disbursement</p>
                  </li>

                </ul>
                <p>The export file should be in a structured, commonly used, machine-readable format that is transferable, such as a .csv.</p>
                <p>And if that person no longer wants you to keep the personal data you’ve collected, you can delete it.</p>
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that constituent’s data from it, or log into the Sandbox and manually remove the data.</p>
              </td>

            </tr>
          </tbody>
        </table>