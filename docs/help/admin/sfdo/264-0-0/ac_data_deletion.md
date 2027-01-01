---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 340800f0433d8503df1980aa4ff81a37e7d3ca0cd17eee1c3ac3e1c78041f359
title: Data Deletion for Admissions Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_data_deletion.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_data_deletion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a923d9e91f9bcc7fb0f94d19e473a10b4b93c2b0ce7c307bc078182b070a5b39
description: Learn how to manage data deletion requests in Admissions Connect.
products:
  - Education
release: "264"
---
# Data Deletion for Admissions Connect

Learn how to manage data deletion requests in Admissions Connect.

- **[Data Deletion for Your Product](https://help.salesforce.com/s/articleView?id=sfdo.ac_data_deletion.htm&release=264.0.0&type=5)**  
    Learn about data deletion for Admissions Connect. Under various data protection and privacy regulations, you may be required to delete personal data of a constituent, such as in response to a GDPR right of erasure request. The following are examples of common requests, considerations, and related procedures to help you determine an action plan for complying with data erasure situations.

## Data Deletion for Your Product

Learn about data deletion for Admissions Connect. Under various data protection and privacy regulations, you may be required to delete personal data of a constituent, such as in response to a GDPR right of erasure request. The following are examples of common requests, considerations, and related procedures to help you determine an action plan for complying with data erasure situations.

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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_important.png)

Important Remember to review both Salesforce Platform documentation AND Salesforce.org product-specific documentation. In addition to the information provided in the table below, review:

- [Data Deletion for Sales Cloud](https://help.salesforce.com/articleview?id=data_deletion_sales.htm&type=5)
- [Data Deletion for Salesforce Platform](https://help.salesforce.com/articleview?id=data_deletion_platform.htm&type=5)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:28.57142857142857%">
            <col style="width:28.57142857142857%">
            <col style="width:42.857142857142854%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18312e166">Common Constituent Request</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18312e169">Actions to Consider</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18312e172">Things to Consider</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d18312e166 ">An applicant has withdrawn their application and wants all of their data removed from the system.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18312e169 ">
                <p>
                  <a href="https://help.salesforce.com/articleview?id=basics_deleting_records.htm" target="_blank">Delete Records</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/articleview?id=deactivating_users.htm" target="_blank">Deactivate (Delete) Users</a>
                </p>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18312e172 ">
                <p>Consider deleting these records and field data for your applicant:</p>
                <ul>
                  <li>
                    <p>Contact</p>
                  </li>

                  <li>
                    <p>Tasks</p>
                  </li>

                  <li>
                    <p>Personal data in unindexed, free-text fields (including JSON fields)</p>
                  </li>

                </ul>
                <p>You can find personal data in unindexed fields by exporting the data, and then searching for the information.</p>
                <p>If applicable, consider deactivating the applicant’s related Community User account and remove any personal information stored on the User record.</p>
                <p>You may also need to delete:</p>
                <ul>
                  <li>
                    <p>Accounts</p>
                  </li>

                  <li>
                    <p>Addresses</p>
                  </li>

                  <li>
                    <p>Affiliations</p>
                  </li>

                  <li>
                    <p>Alerts</p>
                  </li>

                  <li>
                    <p>Application Reviews</p>
                  </li>

                  <li>
                    <p>Applications</p>
                  </li>

                  <li>
                    <p>Cases</p>
                  </li>

                  <li>
                    <p>Course Connections</p>
                  </li>

                  <li>
                    <p>Document Checklist Items</p>
                  </li>

                  <li>
                    <p>Education Histories</p>
                  </li>

                  <li>
                    <p>Files</p>
                  </li>

                  <li>
                    <p>Leads</p>
                  </li>

                  <li>
                    <p>Notes</p>
                  </li>

                  <li>
                    <p>Program Enrollments</p>
                  </li>

                  <li>
                    <p>Relationships</p>
                  </li>

                </ul>
                <p>Be aware deleting certain applicant records could create conflicts with various requirements around data retention. If so, you may consider anonymizing but should weigh all the options with a legal advisor.</p>
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that constituent’s data from it, or log into the Sandbox and manually remove the data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d18312e166 ">An admissions team member has retired and the institution requests that you remove all of their associated data.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18312e169 ">
                <p>
                  <a href="https://help.salesforce.com/articleview?id=basics_deleting_records.htm" target="_blank">Delete Records</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/articleview?id=deactivating_users.htm" target="_blank">Deactivate (Delete) Users</a>
                </p>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18312e172 ">
                <p>In addition to deactivating the User record and deleting their Contact record, consider deleting:</p>
                <ul>
                  <li>
                    <p>Application Reviews</p>
                  </li>

                  <li>
                    <p>Tasks</p>
                  </li>

                  <li>
                    <p>Cases</p>
                  </li>

                  <li>
                    <p>Any personal data in unindexed, free-text fields</p>
                  </li>

                </ul>
                <p>You can find personal data in unindexed fields by exporting the data, and then searching for the information.</p>
                <p>You may also need to delete:</p>
                <ul>
                  <li>
                    <p>Notes</p>
                  </li>

                  <li>
                    <p>Alerts</p>
                  </li>

                  <li>
                    <p>Addresses</p>
                  </li>

                  <li>
                    <p>Course Offerings</p>
                  </li>

                  <li>
                    <p>Leads</p>
                  </li>

                  <li>
                    <p>Accounts</p>
                  </li>

                </ul>
                <p>Be aware that deleting certain records could create conflicts with various requirements around data retention. If so, you may consider anonymization instead of deletion, but should weigh all the options with a legal advisor.</p>
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that user’s data from it, or log into the Sandbox and manually remove the data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d18312e166 ">A prospect, applicant, or student doesn't want you to store her email address and phone number.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18312e169 ">
                <p>
                  <a href="https://help.salesforce.com/articleview?id=sales_core_manage_contacts.htm" target="_blank">Manage Contacts</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/articleview?id=accounts_manage.htm" target="_blank">Manage Accounts</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/articleview?id=dev_objectedit.htm" target="_blank">Manage Custom Objects</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/articleview?id=deactivating_users.htm" target="_blank">Deactivate (Delete) Users</a>
                </p>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18312e172 ">
                <p>Consider deleting data in any fields that store the person’s email address and phone number.</p>
                <p>Admissions Connect is built on the EDA framework which also includes these custom email and phone fields and objects:</p>
                <ul>
                  <li>
                    <p>Alternate Email</p>
                  </li>

                  <li>
                    <p>University Email</p>
                  </li>

                  <li>
                    <p>Work Email</p>
                  </li>

                  <li>
                    <p>Work Phone</p>
                  </li>

                  <li>
                    <p>Address Object</p>
                  </li>

                </ul>
                <p>If you’ve created other records or activities related to the person, consider removing the email address and phone number from those records too.</p>
                <p>If applicable, you may need to deactivate the related Community User account and remove the user email address.&nbsp;</p>
                <p style="margin-bottom:0;">You may also want to remove data from Salesforce standard Email and Phone fields as well.</p>
              </td>

            </tr>
          </tbody>
        </table>