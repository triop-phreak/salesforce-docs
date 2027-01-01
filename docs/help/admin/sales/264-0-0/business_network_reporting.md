---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b3ca8a688a0a15a7f38bdc5475333e2ad7247274952e8759b4c9b9fa1c26555
title: Report on Salesforce to Salesforce Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/business_network_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.business_network_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62598ccc80d3f7ec78b7ccf8b97faf98c7f2b09cc4f0fe27b538d8a47ccf005c
description: To track Salesforce to Salesforce activity and updates, create custom reports.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Report on Salesforce to Salesforce Activity

To track Salesforce to Salesforce activity and updates, create custom reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions
            </p>
            <p style="margin-bottom:0;">Workflow is available in: <strong>Enterprise</strong>, <strong>Performance</strong>,
              <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Salesforce to Salesforce is scheduled for retirement as of Spring ’27. See [Salesforce to Salesforce Retirement](https://help.salesforce.com/s/articleView?id=005103355&type=1&language=en_US).

There are a number of ways you might use custom reports in Salesforce to Salesforce.

- To track your survey responses in one location, create a custom list view or custom report. Also, add the Connection Finder field to contact and account list views and reports.
- To track connection activity and details, create a “Connections with Accounts” custom report type. The report only displays connections that are associated with accounts.
- To view connection information for your published or subscribed objects, create custom report types for those objects.
- To view which records are shared with multiple connections, create a custom report for the shared objects. To view records shared with multiple connections in a list view, add the Sent Connection Name field to an existing or new view and verify that enhanced lists are disabled.
- To view shared leads that were deleted by a connected organization, create a “Connections with Leads” custom report type .