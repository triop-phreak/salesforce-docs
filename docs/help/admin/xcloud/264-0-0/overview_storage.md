---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5665307c658d151afee25ecf9a2e3fdacec5c7b81f29e35ee5eb09a8aff3d96
title: Data and File Storage Allocations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/overview_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.overview_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e5e71d9de27ab534dac96d29ae0cc5e10fc71706f81b1bc99de92fd305c1562
description: Storage allocation per Salesforce edition and number of standard licensed users in your organization.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Data and File Storage Allocations

Storage allocation per Salesforce edition and number of standard licensed users in your organization.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28962e209">Salesforce Edition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28962e212">Data Storage Minimum per Org</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28962e215">Data Storage Allocation per User License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28962e218">File Storage Allocation per Org</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e209 ">Contact Manager</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e212 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e215 ">20 MB</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e218 ">10 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e209 ">Group</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e212 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e215 ">20 MB</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e218 ">10 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e209 ">Professional</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e212 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e215 ">20 MB</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e218 ">10 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e209 ">Enterprise</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e212 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e215 ">20 MB</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e218 ">10 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e209 ">Performance</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e212 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e215 ">
              <p>120 MB</p>
              <p style="margin-bottom:0;">20 MB for Lightning Platform Starter user licenses</p>
            </td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e218 ">10 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e209 ">Unlimited</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e212 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e215 ">
              <p>120 MB</p>
              <p style="margin-bottom:0;">20 MB for Lightning Platform Starter user licenses</p>
            </td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e218 ">10 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e209 ">Developer</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e212 ">5 MB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e215 ">N/A</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e218 ">20 MB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e209 ">Personal</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e212 ">20 MB (approximately 10,000 records)</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e215 ">N/A</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e218 ">20 MB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e209 ">Essentials</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e212 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e215 ">N/A</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e218 ">1 GB</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e209 ">Starter</td>

            <td data-label="Data Storage Minimum per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e212 ">10 GB</td>

            <td data-label="Data Storage Allocation per User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e215 ">N/A</td>

            <td data-label="File Storage Allocation per Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d28962e218 ">1 GB</td>

          </tr>
        </tbody>
      </table>

## Archive Data

For certain use cases, data archival is a strong alternative to storage. The Archive app minimizes storage usage by automatically archiving old or inactive data. It includes the Storage Analyzer, a visualization tool that highlights top objects consuming storage and their usage history. Use this information to plan your data and file management strategy.

If you're concerned about reaching your storage limit, read about [Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive.htm&type=5&language=en_US) and the [Storage Analyzer](https://help.salesforce.com/s/articleView?id=xcloud.archive_storage_analyzer.htm&type=5&language=en_US) in Salesforce Help. Archive is available at an additional charge.

#### See Also

- [Salesforce Editions](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition.htm&release=264.0.0&type=5 "We offer bundles of features and services, each geared toward specific business needs.")
- [Salesforce Features and Edition Allocations](https://help.salesforce.com/s/articleView?id=xcloud.overview_limits_general.htm&release=264.0.0&type=5 "Allocations for Salesforce features by edition.")