---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba2a7ba44c110a40d8de70ec0346efdadd4f12cae2ef61af596e1f1e12b39b8e
title: Data and Storage Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_monitorresources.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_monitorresources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cc2c34fb9dc4543045a191358aa4fd6161800e2477de19e32d0b596f52d8145
description: View your Salesforce org’s storage limits and usage from the Storage Usage page in Setup.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Data and Storage Resources

View your Salesforce org’s storage limits and usage from the Storage Usage page in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164280e62">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e62 ">To view storage usage:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e62 ">
            <p>Manage Internal Users</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Manage
              Users</p>
          </td>

        </tr>
      </tbody>
    </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip Setup with Agentforce can help you review your data and file storage usage. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US) and [Org Health and Usage in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_org_health_usage.htm&language=en_US).

Storage is divided into two categories. File storage includes files in attachments, Files home, Salesforce CRM Content, Chatter files (including user photos), the Documents tab, the custom File field on Knowledge articles, and Site.com assets. Data storage includes:

- Accounts
- Action Cadence
- Action Cadence Rule
- Action Cadence Rule Condition
- Action Cadence Step
- Action Cadence Step Tracker
- Action Cadence Step Variant
- Action Cadence Tracker
- Action Cadence Step Monthly Metric
- Article types (format: “\[Article Type Name\]”)
- Article type translations (format: “\[Article Type Name\] Version”)
- Campaigns
- Campaign Members
- Cases
- Case Teams
- Contacts
- Contracts
- Custom objects
- Data translations
- Email messages
- Engagement Attendee
- Engagement Interaction
- Engagement Topic
- Events
- Flow Interviews
- Forecast items
- Google docs
- Ideas
- Leads
- List Email
- Notes
- Opportunities
- Opportunity Splits
- Orders
- Quotes
- Quote Template Rich Text Data
- Solutions
- Tags: Unique tags
- Tasks
- All objects tied to Field Service enablement (for a full list, see the [Field Service Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_soap_objects.htm))

## Data Storage

Starting in late March 2019, Contact Manager, Group, Essentials, Professional, Enterprise, Performance, and Unlimited Editions are allocated 10 GB for data storage, plus incrementally added user storage. Starter Edition is allocated 10 GB for data storage, plus incrementally added user storage. For example, a Professional Edition org with 10 users receives 10 GB of data storage, plus 200 MB, for 10.2 GB of total data storage.

Salesforce Order Management storage is counted separately from overall data. Order Management allocates 50 MB for managed orders and 50 MB for unmanaged orders that are in the Order Management SKU.

## File Storage

Contact Manager, Group, Professional, Enterprise, Performance, and Unlimited Editions are allocated 10 GB of file storage per org. Essentials and Starter Editions are allocated 1 GB of file storage per org.

File storage and data storage are calculated asynchronously, so if you import or add a large number of records or files, the change in your org’s storage usage isn’t reflected immediately.

The minimum values apply to Salesforce and Salesforce Platform user licenses. If your org uses custom user licenses, contact Salesforce to determine your exact storage amount.

## Big Object Storage

Contact Manager, Group, Enterprise, Performance, Unlimited, Developer, and Personal editions are allocated storage for 1 million big object records per org. Contact Salesforce to increase the limit. Big object storage is calculated asynchronously, so new records aren’t immediately reflected. While big object record limits aren’t actively monitored, Salesforce reserves the right to enforce the limit if necessary. In most cases, the allocation is enforced and records can’t be added when the allocation is exceeded. For active production orgs, the allocation of big object records is enforced contractually.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164280e293">Salesforce Edition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164280e296">Data Storage Minimum per Org</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164280e299">Data Storage Allocation per User License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164280e302">File Storage Allocation per Org</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e293 ">Contact Manager</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e296 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e299 ">20 MB</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e302 ">10 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e293 ">Group</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e296 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e299 ">20 MB</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e302 ">10 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e293 ">Professional</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e296 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e299 ">20 MB</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e302 ">10 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e293 ">Enterprise</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e296 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e299 ">20 MB</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e302 ">10 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e293 ">Performance</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e296 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e299 ">
              <p>120 MB</p>
              <p style="margin-bottom:0;">20 MB for Lightning Platform Starter user licenses</p>
            </td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e302 ">10 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e293 ">Unlimited</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e296 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e299 ">
              <p>120 MB</p>
              <p>20 MB for Lightning Platform Starter user licenses</p>
              <p style="margin-bottom:0;">1 GB for
                Advanced and Max edition user licenses</p>
            </td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e302 ">10 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e293 ">Developer</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e296 ">5 MB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e299 ">N/A</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e302 ">20 MB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e293 ">Personal</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e296 ">20 MB (approximately 10,000 records)</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e299 ">N/A</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e302 ">20 MB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e293 ">Essentials</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e296 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e299 ">N/A</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e302 ">1 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e293 ">Starter</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e296 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e299 ">N/A</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d164280e302 ">1 GB</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Under Current File Storage Usage, the values in the Percent column represent the percentage of storage in use rather than of all storage available. So, let's say there's one photo file in storage and no other file types. The Percent value for that one photo file is 100%. Our one photo file is using all the file storage currently in use. Add more files of different types, and the percentage is recalculated.

Notice in this illustration how the Percent values for Photos and Content Bodies add up to 100%. Though the file sizes add up to only 475 KB, these files represent 100% of the files currently using storage.

![Current File Storage Usage values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/admin_monitorresources_storage.png)

These breakdown tables usually total 100%. Sometimes they total 99% or 101%, because the Storage Usage page rounds each value to one decimal place.

If your org uses custom user licenses, contact Salesforce to determine if these licenses provide more storage.

## View Storage Usage

To view your org’s current storage usage from Setup, enter Storage Usage in the Quick Find box, then select **Storage Usage**. The page shows the available space for data storage and file storage, the amount of storage in use per record type, the top users by storage usage, and the largest files in order of size. To view what types of data a particular user is storing, click that user’s name.

In all Editions except Personal Edition, admins can view storage usage on a user-by-user basis.

- From Setup, enter Users in the Quick Find box, then select **Users**.
- Click the name of any user.
- Click **View** next to the Used Data Space or Used File Space fields to view that user’s storage usage by record type.

Data storage and file storage are calculated asynchronously and your org’s storage usage isn’t updated immediately. Keep this in mind if you import or add many records or files.

Individual users can view their own storage usage in their personal information.

The Storage Usage page shows current usage only. There’s no standard way to track your org’s historical storage usage.

## Archive Data

For certain use cases, data archival is a strong alternative to storage. To minimize storage usage, the Archive app automatically archives old or inactive data. It includes the Storage Analyzer, a visualization tool that highlights top objects consuming storage and their usage history. Use this information to plan your data and file management strategy.

If you're concerned about reaching your storage limit, read about [Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive.htm&language=en_US) and the [Storage Analyzer](https://help.salesforce.com/s/articleView?id=xcloud.archive_storage_analyzer.htm&language=en_US) in Salesforce Help. Archive is available at an additional charge.

## Increase Storage

When you need more storage, increase your storage limit or reduce your storage usage.

- Purchase more storage space, or add user licenses in Professional, Enterprise, Unlimited, and Performance Editions.
- Delete outdated leads or contacts.
- Remove any unnecessary attachments.
- Delete files in Salesforce CRM Content.

## Storage Considerations

When planning your storage needs, keep in mind:

- Person accounts count against both account and contact storage because each person account consists of one account and one contact.
- Archived activities count against storage.
- Active or archived products, price books, price book entries, and assets don’t count against storage.
- Starting in Spring '26, Financial Account Balance and Financial Account Party records don't count against data storage. Financial Account records continue to count.