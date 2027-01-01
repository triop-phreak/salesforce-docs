---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e73c33ece0e8ce6a8e916b58eacc0f4b3ad9450f540b7472f3665e2f2c7134d
title: Data Deletion for PMM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/pmm_data_deletion.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.pmm_data_deletion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c779affa6722b3bba8db6981e67312979565c382c364d7f585364823339b49cd
description: Get guidance on deleting personal data as you comply with the GDPR right of erasure request.
products:
  - Nonprofit
release: "264"
---
# Data Deletion for PMM

Get guidance on deleting personal data as you comply with the GDPR right of erasure request.

- **[Data Deletion for Your Product](https://help.salesforce.com/s/articleView?id=sfdo.pmm_data_deletion.htm&release=264.0.0&type=5)**  
    Learn about data deletion for Program Management Module. Under various data protection and privacy regulations, you may be required to delete personal data of a constituent, such as in response to a GDPR right of erasure request. The following are examples of common requests, considerations, and related procedures to help you determine an action plan for complying with data erasure situations.

## Data Deletion for Your Product

Learn about data deletion for Program Management Module. Under various data protection and privacy regulations, you may be required to delete personal data of a constituent, such as in response to a GDPR right of erasure request. The following are examples of common requests, considerations, and related procedures to help you determine an action plan for complying with data erasure situations.

Not all deletion methods completely erase records from the database. Deleting a record may only move it to the [Recycle Bin](https://help.salesforce.com/articleview?id=home_delete.htm&type=5), and therefore personal data can still be accessed and restored. If you are required under a law or otherwise to ensure records are erased, be sure that you understand how record deletion works within Salesforce, and how to remove personal data from your instance in ways that meet your obligations.

We offer the following examples of common requests and considerations to help you plan how best to honor constituent requests around data deletion. These are only suggestions for your review, and not guaranteed steps for ensuring compliance with any legal rule.

Keep in mind that addressing constituent requests, including those provided for under the GDPR, can be challenging. A one-size-fits-all strategy may not always work, and you may need to adjust your approach when balancing organizational needs and legal obligations. For example, if exporting personal data to satisfy a GDPR data portability request may violate someone else’s rights, you might consider narrowing the fields in scope rather than exporting all data. If deleting personal data to satisfy a GDPR erasure request may conflict with other requirements around record preservation, you might consider anonymizing certain fields rather than wholesale deletion.

As always, there are pros and cons to each approach, including legal and business impacts and risks, and you are responsible for your own compliance obligations in your use of the Salesforce Services and Salesforce.org applications. You should work with your advisors, including legal counsel, to determine whether you are covered under a legal requirement, and come up with a compliance plan that’s best for your organization.

Salesforce resources:

- [Data Deletion: Delete Personal Data](https://help.salesforce.com/articleview?id=data_deletion.htm&type=5)
- [Delete Records](https://help.salesforce.com/articleview?id=basics_deleting_records.htm&type=5)
- [Recycle Bin](https://help.salesforce.com/articleview?id=home_delete.htm&type=5)
- [Empty Specific Records out of the Recycle Bin](https://help.salesforce.com/articleview?id=000206726&type=1)
- [Hard Delete Records](https://help.salesforce.com/articleview?id=000135460&type=1)
- [Data Backup](https://help.salesforce.com/articleview?id=000352139&type=1&mode=1)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/images/icon_important.png)

Important Remember to review both Salesforce Platform documentation AND Salesforce.org product-specific documentation. In addition to the information provided in the table below, review:

- [Data Deletion for Sales Cloud](https://help.salesforce.com/articleview?id=data_deletion_sales.htm&type=5)
- [Data Deletion for Salesforce Platform](https://help.salesforce.com/articleview?id=data_deletion_platform.htm&type=5)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5382e165">Common Constituent Request</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5382e168">Actions to Consider</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5382e171">Things to Consider</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d5382e165 ">A constituent has stopped engaging with your programs and wants his personal data to be removed from your system.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d5382e168 ">
                <a href="https://help.salesforce.com/articleview?id=basics_deleting_records.htm&amp;type=5&amp;language=en_us" target="_blank">Delete Records</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d5382e171 ">
                <p>Consider deleting these records and field data for your constituent.</p>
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
                    <p>Personal data in unindexed, free-text fields.</p>
                  </li>

                </ul>
                <p>You can find personal data in unindexed fields by exporting the data, and then searching for the information.</p>
                <p>You may also consider deleting:</p>
                <ul>
                  <li>
                    <p>Program Engagements</p>
                  </li>

                  <li>
                    <p>Service Deliveries</p>
                  </li>

                  <li>
                    <p>Affiliations</p>
                  </li>

                  <li>
                    <p>Relationships</p>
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
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> In order to preserve engagement history, consider assigning Program Engagements, Program Cohorts, and Service Deliveries to an anonymous or placeholder Account.</div>
                  </div>
                </div>
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that constituent’s data from it, or log into the Sandbox and manually remove the data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d5382e165 ">A constituent has died and her spouse has requested that you remove her from the system.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d5382e168 ">
                <a href="https://help.salesforce.com/articleview?id=basics_deleting_records.htm&amp;type=5&amp;language=en_us" target="_blank">Delete Records</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d5382e171 ">
                <p>In addition to deleting the constituent's Contact record, consider deleting:</p>
                <ul>
                  <li>
                    <p>Tasks</p>
                  </li>

                  <li>
                    <p>Notes</p>
                  </li>

                  <li>
                    <p>Calendar events</p>
                  </li>

                  <li>
                    <p>Household</p>
                  </li>

                  <li>
                    <p>Household Account</p>
                  </li>

                  <li>
                    <p>Addresses</p>
                  </li>

                  <li>
                    <p>Personal data in unindexed, free-text fields.</p>
                  </li>

                </ul>
                <p>You can find personal data in unindexed fields by exporting the data, and then searching for the information.</p>
                <p>You may also consider deleting:</p>
                <ul>
                  <li>
                    <p>Program Engagements</p>
                  </li>

                  <li>
                    <p>Service Deliveries</p>
                  </li>

                  <li>
                    <p>Affiliations</p>
                  </li>

                  <li>
                    <p>Relationships</p>
                  </li>

                  <li>
                    <p>Addresses</p>
                  </li>

                </ul>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> In order to preserve Service Delivery metrics, consider assigning Program Engagements and Service Deliveries to an anonymous or placeholder Contact record.</div>
                  </div>
                </div>
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that customer’s data from it, or log into the Sandbox and manually remove the data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d5382e165 ">A constituent doesn't want you to store her email address and phone number.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d5382e168 ">
                <p>
                  <a href="https://help.salesforce.com/articleview?id=sales_core_manage_contacts.htm&amp;type=5" target="_blank">Manage Contacts</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/articleview?id=accounts_manage.htm&amp;type=5" target="_blank">Manage Accounts</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/articleview?id=dev_objectedit.htm&amp;type=5" target="_blank">Manage Custom Objects</a>
                </p>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d5382e171 ">
                <p>Consider deleting data in any fields that store the constituent's email address and phone number.</p>
                <p>You may consider deleting information in these standard Salesforce Contact fields.</p>
                <ul>
                  <li>
                    <p>Home Phone</p>
                  </li>

                  <li>
                    <p>Other Phone</p>
                  </li>

                  <li>
                    <p>Mobile</p>
                  </li>

                  <li>
                    <p>Email</p>
                  </li>

                  <li>
                    <p>Mailing Address</p>
                  </li>

                  <li>
                    <p>Other Address</p>
                  </li>

                </ul>
                <p style="margin-bottom:0;">If you’ve created other records or activities related to the constituent, consider removing her email address and phone number from those records, and from Salesforce standard Email and Phone fields.</p>
              </td>

            </tr>
          </tbody>
        </table>