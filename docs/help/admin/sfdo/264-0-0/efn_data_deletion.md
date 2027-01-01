---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: febc0c588ba7cecea6ef0f6cdeee99c2018adcaa97a0e3c92c5b38a21b22a327
title: Einstein for Nonprofits Data Deletion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/efn_data_deletion.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.efn_data_deletion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6d6129333acd945c275b8ccbd87082a040bdce9bbde1e7f3a5b301acfcec420
description: Consider these factors when deleting data in Einstein for Nonprofits to stay compliant with data protention and privacy regulations such as GDPR.
products:
  - Nonprofit
release: "264"
---
# Einstein for Nonprofits Data Deletion

Consider these factors when deleting data in Einstein for Nonprofits to stay compliant with data protention and privacy regulations such as GDPR.

- **[Data Deletion for Your Product](https://help.salesforce.com/s/articleView?id=sfdo.efn_data_deletion.htm&release=264.0.0&type=5)**  
    Learn about data deletion for Einstein for Nonprofits. Under various data protection and privacy regulations, you may be required to delete personal data of a constituent, such as in response to a GDPR right of erasure request. The following are examples of common requests, considerations, and related procedures to help you determine an action plan for complying with data erasure situations.

## Data Deletion for Your Product

Learn about data deletion for Einstein for Nonprofits. Under various data protection and privacy regulations, you may be required to delete personal data of a constituent, such as in response to a GDPR right of erasure request. The following are examples of common requests, considerations, and related procedures to help you determine an action plan for complying with data erasure situations.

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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-einstein_for_nonprofits-264-0-0-production-enus/a977ea03-f402-4e9d-a248-f37b5563fdea/images/icon_important.png)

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
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3355e162">Common Constituent Request</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3355e165">Actions to Consider</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3355e168">Things to Consider</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d3355e162 ">A donor has stopped giving and wants his personal data to be removed from your system.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d3355e165 ">
                <a href="https://help.salesforce.com/articleview?id=basics_deleting_records.htm&amp;type=5&amp;language=en_us" target="_blank">Delete Records</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d3355e168 ">
                <p>Consider deleting these records and field data for your donor.</p>
                <ul>
                  <li>Contact</li>

                  <li>Tasks</li>

                  <li>Calendar events</li>

                  <li>Personal data in unindexed, free-text fields</li>

                </ul>
                <p>You can find personal data in unindexed fields by exporting the data, and then searching for the information.</p>
                <p>You may also consider deleting:</p>
                <ul>
                  <li>Opportunities</li>

                  <li>Recurring Donations</li>

                  <li>Cases</li>

                  <li>Leads</li>

                  <li>Notes</li>

                  <li>Affiliations</li>

                  <li>Relationships</li>

                  <li>Addresses</li>

                  <li>Households</li>

                  <li>Household Accounts</li>

                  <li>NPSP Data Import records </li>

                </ul>
                <p><strong>NOTE</strong>: In order to preserve donation history, consider assigning Opportunities to an anonymous or placeholder Account.</p>
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that constituent’s data from it, or log into the Sandbox and manually remove the data. </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d3355e162 ">A volunteer has died and her spouse has requested that you remove her from the system.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d3355e165 ">
                <a href="https://help.salesforce.com/articleview?id=basics_deleting_records.htm&amp;type=5&amp;language=en_us" target="_blank">Delete Records</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d3355e168 ">
                <p>In addition to deleting the volunteer's Contact or Lead record, consider deleting:</p>
                <ul>
                  <li>Tasks</li>

                  <li>Notes</li>

                  <li>Calendar events</li>

                  <li>Household</li>

                  <li>Household Account</li>

                  <li>Addresses</li>

                  <li>Personal data in unindexed, free-text fields</li>

                </ul>
                <p>You can find personal data in unindexed fields by exporting the data, and then searching for the information.</p>
                <p><strong>NOTE</strong>: In order to preserve Volunteer Hours metrics, consider assigning Volunteer Hours to an anonymous or placeholder Contact record.</p>
                <p style="margin-bottom:0;">If you maintain a Sandbox environment, you may want to refresh the environment afterward to remove that customer’s data from it, or log into the Sandbox and manually remove the data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d3355e162 ">A constituent doesn't want you to store her email address and phone number.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d3355e165 ">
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

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d3355e168 ">
                <p>Consider deleting data in any fields that store your constituent's email address and phone number.</p>
                <p>NPSP also includes these custom email and phone fields and objects: </p>
                <ul>
                  <li>Personal Email</li>

                  <li>Work Email</li>

                  <li>Alternate Email</li>

                  <li>Matching Gift Email</li>

                  <li>Work Phone</li>

                  <li>Household Phone</li>

                  <li>Matching Gift Phone</li>

                  <li>Address Object</li>

                </ul>
                <p style="margin-bottom:0;">If you’ve created other records or activities related to your constituent, consider removing her email address and phone number from those records, and from Salesforce standard Email and Phone fields.</p>
              </td>

            </tr>
          </tbody>
        </table>