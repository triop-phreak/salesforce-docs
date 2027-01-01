---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84ae951bbe673eb12fabb0931037bd775fee0d222943e24c1fd513b25d21c998
title: GM Data Deletion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_data_deletion.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_data_deletion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c6f4899e5f59b8d61993167f040c73c9bec5fe8e910ea2f84f72d77283077a6
description: Learn how to manage data deletion requests in Grants Management.
products:
  - Nonprofit
release: "264"
---
# GM Data Deletion

Learn how to manage data deletion requests in Grants Management.

- **[Data Deletion for Your Product](https://help.salesforce.com/s/articleView?id=sfdo.gm_data_deletion.htm&release=264.0.0&type=5)**  
    Learn about data deletion for Grants Management. Under various data protection and privacy regulations, you may be required to delete personal data of a constituent, such as in response to a GDPR right of erasure request. The following are examples of common requests, considerations, and related procedures to help you determine an action plan for complying with data erasure situations.

## Data Deletion for Your Product

Learn about data deletion for Grants Management. Under various data protection and privacy regulations, you may be required to delete personal data of a constituent, such as in response to a GDPR right of erasure request. The following are examples of common requests, considerations, and related procedures to help you determine an action plan for complying with data erasure situations.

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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_important.png)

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
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7363e166">Common Constituent Request</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7363e169">Actions to Do</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7363e172">Things to Consider</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d7363e166 ">A grantee is no longer receiving funds and wants their personal data removed.</td>

              <td data-label="Actions to Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d7363e169 ">
                <a href="https://help.salesforce.com/articleview?id=basics_deleting_records.htm&amp;type=5&amp;language=en_us" target="_blank">Delete Records</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d7363e172 ">
                <p>You may consider deleting information in these Contact or field:</p>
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
                <p>You may also consider deleting:</p>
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
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that constituent’s data from it, or log into the Sandbox and manually remove the data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d7363e166 ">A grantseeker is not awarded a grant and asks you remove all of their personal data.</td>

              <td data-label="Actions to Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d7363e169 ">
                <p>
                  <a href="https://help.salesforce.com/articleview?id=basics_deleting_records.htm&amp;type=5&amp;language=en_us" target="_blank">Delete Records</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/articleview?id=deactivating_users.htm&amp;type=5" target="_blank">Deactivate (Delete) Users</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/articleview?id=account_owner.htm&amp;type=5" target="_blank">Update Record Owner</a>
                </p>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d7363e172 ">
                <p>In addition to deleting the grantseeker’s Contact record, consider deleting:</p>
                <ul>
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
                <p>If applicable, consider updating record ownership of any records that user owned, deactivating the faculty member’s User account, and removing any personal information stored on the User record.</p>
                <p>You may also consider deleting:</p>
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
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that constituent’s data from it, or log into the Sandbox and manually remove the data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d7363e166 ">A grantseeker doesn't want you to store their email address and phone number.</td>

              <td data-label="Actions to Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d7363e169 ">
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

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d7363e172 ">
                <p>Consider deleting data in any fields that store that grantseeker’s email address and phone number.</p>
                <p style="margin-bottom:0;">If you’ve created other records or activities related to that grantseeker, consider removing her email address and phone number from those records, and from Salesforce standard Email and Phone fields.</p>
              </td>

            </tr>
          </tbody>
        </table>