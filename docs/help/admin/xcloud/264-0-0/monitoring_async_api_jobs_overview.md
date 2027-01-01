---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a7458282c8bf3c8c82a5e221114c8f73ce8dd902e1562a41fec7b76d0a195b5
title: Manage Bulk Data Load Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/monitoring_async_api_jobs_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.monitoring_async_api_jobs_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce94aefeff415fa503e6f2bbcc334a209c976a01acc8ebe74a51b010c7fb0448
description: You can create update, or delete a large volume of records with the Bulk API, which is optimized for processing large sets of data. It makes it simple to load, update, or delete data from a few thousand to millions of records.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Bulk Data Load Jobs

You can create update, or delete a large volume of records with the Bulk API, which is optimized for processing large sets of data. It makes it simple to load, update, or delete data from a few thousand to millions of records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d138871e77">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138871e77 ">To monitor bulk data load jobs:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138871e77 ">Manage Data Integrations, API Enabled, View Setup and Configuration</td>

        </tr>
      </tbody>
    </table>

- **[Monitor Bulk Data Load Jobs](https://help.salesforce.com/s/articleView?id=xcloud.monitoring_async_api_jobs.htm&release=264.0.0&type=5)**  
    Process a set of records by creating a job that contains data that will be processed asynchronously. The job specifies which object is being processed and what type of operation is being used.
- **[View Bulk Data Load Job Details](https://help.salesforce.com/s/articleView?id=xcloud.monitoring_async_api_jobs_details.htm&release=264.0.0&type=5)**  
    When you create update, or delete a large volume of records with the Bulk API or Bulk API 2.0, each job has a Job Detail page where you can monitor the progress of the job.

#### See Also

- [_Introduction to Bulk API 2.0_](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm)