---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a1414e3cd5cc9f9d7f5710290fa3e53c06d8d1ccd99f52ba63b357bdcb8ad13
title: Data Portability for PMM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/pmm_data_portability.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.pmm_data_portability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0e1a28f3bea4181d71aaa8d4bb3265be07ab32a18f87ae6359a4487791db089
description: Export customer-related data upon request in compliance.
products:
  - Nonprofit
release: "264"
---
# Data Portability for PMM

Export customer-related data upon request in compliance.

- **[Data Portability for Your Product](https://help.salesforce.com/s/articleView?id=sfdo.pmm_data_portability.htm&release=264.0.0&type=5)**  
    Learn about data portability for Program Management Module. When your constituents request it, prepare and pack up the data you've received from them so that you can work toward complying with GDPR data portability and export requirements. We offer the following examples of common requests and considerations to help you plan how best to honor constituent requests around data portability. These are only suggestions for your review, and not guaranteed steps for ensuring compliance with any legal rule.

## Data Portability for Your Product

Learn about data portability for Program Management Module. When your constituents request it, prepare and pack up the data you've received from them so that you can work toward complying with GDPR data portability and export requirements. We offer the following examples of common requests and considerations to help you plan how best to honor constituent requests around data portability. These are only suggestions for your review, and not guaranteed steps for ensuring compliance with any legal rule.

Keep in mind that addressing constituent requests, including those provided for under the GDPR, can be challenging. A one-size-fits-all strategy may not always work, and you may need to adjust your approach when balancing organizational needs and legal obligations. For example, if exporting personal data to satisfy a GDPR data portability request may violate someone else’s rights, you might consider narrowing the fields in scope rather than exporting all data. If deleting personal data to satisfy a GDPR erasure request may conflict with other requirements around record preservation, you might consider anonymizing certain fields rather than wholesale deletion.

As always, there are pros and cons to each approach, including legal and business impacts and risks, and you are responsible for your own compliance obligations in your use of the Salesforce Services and Salesforce.org applications. You should work with your advisors, including legal counsel, to determine whether you are covered under a legal requirement, and come up with a compliance plan that’s best for your organization.

Salesforce resources:

- [Data Portability: Give Customers Their Data when They Want It](https://help.salesforce.com/articleview?id=data_portability.htm&type=5)
- [Export Backup Data](https://help.salesforce.com/articleview?id=admin_exportdata.htm&type=5)
- [Export results of SOQL query from workbench](https://help.salesforce.com/articleview?id=000205697&type=1)
- [Export Data with Data Loader](https://developer.salesforce.com/docs/atlas.en-us.208.0.dataloader.meta/dataloader/exporting_data.htm)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/images/icon_important.png)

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
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3543e140">Common Constituent Request</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3543e143">Actions to Consider</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3543e146">Things to Consider</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d3543e140 ">A constituent is moving out of state and will not be participating in your programs anymore. He wants to take his information with him.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d3543e143 ">
                <a href="https://help.salesforce.com/articleview?id=exporting_data.htm&amp;type=5&amp;language=en_us" target="_blank">Export Data</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d3543e146 ">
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
                    <p>Program Engagements</p>
                  </li>

                  <li>
                    <p>Program Cohorts</p>
                  </li>

                  <li>
                    <p>Service Deliveries</p>
                  </li>

                  <li>
                    <p>Addresses</p>
                  </li>

                  <li>
                    <p>Households</p>
                  </li>

                  <li>
                    <p>Household Accounts</p>
                  </li>

                </ul>
                <p>The export file should be in a structured, commonly used, machine-readable format that is transferable, such as a .csv.</p>
                <p style="margin-bottom:0;">And if that person no longer wants you to keep the personal data you’ve collected, you can delete it.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d3543e140 ">A constituent decided to cease engagements with your organization and will not engage with your organization again. He asked for the personal data you collected from him.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d3543e143 ">
                <a href="https://help.salesforce.com/articleview?id=exporting_data.htm&amp;type=5&amp;language=en_us" target="_blank">Export Data</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d3543e146 ">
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
                    <p>Program Engagements</p>
                  </li>

                  <li>
                    <p>Program Cohorts</p>
                  </li>

                  <li>
                    <p>Service Deliveries</p>
                  </li>

                  <li>
                    <p>Addresses</p>
                  </li>

                  <li>
                    <p>Households</p>
                  </li>

                  <li>
                    <p>Household Accounts</p>
                  </li>

                </ul>
                <p>Export the donor's data to retain it. The export file should be in a structured, commonly used, machine-readable format that is transferable, such as a .csv.</p>
                <p>And if that person no longer wants you to keep the personal data you’ve collected, you can delete it.</p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> In order to preserve donation history, consider assigning Opportunities to an anonymous or placeholder Account.</div>
                  </div>
                </div>
              </td>

            </tr>
          </tbody>
        </table>