---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2d95dfd8e4850df9e4f1ab1e8fad02c3d5628637354fe8a752a9c0f521465ab
title: Student Success Hub Data Deletion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_data_deletion.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_data_deletion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c237458d29c25153088415d853668416193fd66bd30cfb8d4a5fa0dbb45df46d
description: Learn how to manage data deletion requests in Student Success Hub.
products:
  - Nonprofit
  - Education
release: "264"
---
# Student Success Hub Data Deletion

Learn how to manage data deletion requests in Student Success Hub.

- **[Data Deletion for Your Product](https://help.salesforce.com/s/articleView?id=sfdo.ssh_data_deletion.htm&release=264.0.0&type=5)**  
    Learn about data deletion for Student Success Hub. Under various data protection and privacy regulations, you may be required to delete personal data of a constituent, such as in response to a GDPR right of erasure request. The following are examples of common requests, considerations, and related procedures to help you determine an action plan for complying with data erasure situations.

## Data Deletion for Your Product

Learn about data deletion for Student Success Hub. Under various data protection and privacy regulations, you may be required to delete personal data of a constituent, such as in response to a GDPR right of erasure request. The following are examples of common requests, considerations, and related procedures to help you determine an action plan for complying with data erasure situations.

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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_important.png)

Important Remember to review both Salesforce Platform documentation AND Salesforce.org product-specific documentation. In addition to the information provided in the table below, review:

- [Data Deletion for Sales Cloud](https://help.salesforce.com/articleview?id=data_deletion_sales.htm&type=5)
- [Data Deletion for Salesforce Platform](https://help.salesforce.com/articleview?id=data_deletion_platform.htm&type=5)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10304e169">Common Constituent Request</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10304e172">Actions to Consider </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10304e175">Things to Consider </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d10304e169 ">A student has withdrawn from school and wants all of her data removed from the system.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d10304e172 ">
                <p>
                  <a href="https://help.salesforce.com/articleview?id=basics_deleting_records.htm&amp;type=5&amp;language=en_us" target="_blank">Delete Records</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/articleview?id=deactivating_users.htm&amp;type=5" target="_blank">Deactivate (Delete) Users</a>
                </p>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d10304e175 ">
                <p>Consider deleting these records and field data for your student: </p>
                <ul>
                  <li>Contact</li>
                  <li>Tasks</li>
                  <li>Calendar events (Appointments)</li>
                  <li>Personal data in unindexed, free-text fields</li>
                </ul>
                <p>You can find personal data in unindexed fields by exporting the data, and then searching for the information.</p>
                <p>Consider deactivating the student’s related Community User account and remove any personal information stored on the User record.</p>
                <p>You may also need to delete:</p>
                <ul>
                  <li>Cases</li>
                  <li>Affiliations</li>
                  <li>Relationships</li>
                  <li>Alerts</li>
                  <li>Course Connections</li>
                  <li>Program Enrollments</li>
                  <li>Leads</li>
                  <li>Notes</li>
                  <li>Addresses</li>
                  <li>Accounts</li>
                </ul>
                <p>Be aware deleting certain student records could create conflicts with various requirements around data retention. If so, you may consider anonymizing but should weigh all the options with a legal advisor.</p>
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that constituent’s data from it, or log into the Sandbox and manually remove the data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d10304e169 ">A support staff member has retired and the university requests that you remove all data associated with him.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d10304e172 ">
                <p>
                  <a href="https://help.salesforce.com/articleview?id=basics_deleting_records.htm&amp;type=5&amp;language=en_us" target="_blank">Delete Records</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/articleview?id=deactivating_users.htm&amp;type=5" target="_blank">Deactivate (Delete) Users</a>
                </p>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d10304e175 ">
                <p>In addition to deactivating the individual's User record and deleting their Contact record, consider deleting: </p>
                <ul>
                  <li>Tasks</li>
                  <li>Cases</li>
                  <li>Calendar events (Appointments)</li>
                  <li>Any personal data in unindexed, free-text fields</li>
                </ul>
                <p>You can find personal data in unindexed fields by exporting the data, and then searching for the information.</p>
                <p>You may also need to delete:</p>
                <ul>
                  <li>Notes</li>
                  <li>Alerts</li>
                  <li>Addresses</li>
                  <li>Course Offerings</li>
                  <li>Leads</li>
                  <li>Accounts</li>
                </ul>
                <p>Be aware deleting certain student records could create conflicts with various requirements around data retention. If so, you may consider anonymizing but should weigh all the options with a legal advisor.</p>
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that constituent’s data from it, or log into the Sandbox and manually remove the data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d10304e169 ">A constituent doesn't want you to store her email address and phone number.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d10304e172 ">
                <p>
                  <a href="https://help.salesforce.com/articleview?id=sales_core_manage_contacts.htm&amp;type=5" target="_blank">Manage Contacts</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/articleview?id=accounts_manage.htm&amp;type=5" target="_blank">Manage Accounts</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/articleview?id=dev_objectedit.htm&amp;type=5" target="_blank">Manage Custom Objects</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/articleview?id=deactivating_users.htm&amp;type=5" target="_blank">Deactivate (Delete) Users</a>
                </p>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d10304e175 ">
                <p>Consider deleting data in any fields that store your constituent’s email address and phone number. </p>
                <p>Student Success Hub is built on the EDA framework which also includes these custom email and phone fields and objects:</p>
                <ul>
                  <li>Alternate Email</li>
                  <li>University Email</li>
                  <li>Work Email</li>
                  <li>Work Phone</li>
                  <li>Address Object</li>
                </ul>
                <p>If you’ve created other records or activities related to your constituent, consider removing her email address and phone number from those records too.</p>
                <p>You may need to deactivate the related Community User account and remove the user email address. Remind your constituent that they will no longer be able to use the Student Success Hub student portal.</p>
                <p style="margin-bottom:0;">You may also want to remove data from Salesforce standard Email and Phone fields as well.</p>
              </td>

            </tr>
          </tbody>
        </table>