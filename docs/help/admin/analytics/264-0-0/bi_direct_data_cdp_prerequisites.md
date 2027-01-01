---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c29a45baa656b3b9eb87d03a8f0e723fc288281c54e0c6063de692c088ba77bd
title: Basic CRM Analytics Direct Data for Data 360 Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_direct_data_cdp_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_direct_data_cdp_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d6b2d4b99d2aab79a891e833b06b6a2b1999633bf15c4a9176b98a3ec89c0c0
description: Using CRM Analytics Direct Data for Data 360 requires the appropriate licenses, org and user account setup, and permissions assigned to user accounts.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Basic CRM Analytics Direct Data for Data 360 Setup

Using CRM Analytics Direct Data for Data 360 requires the appropriate licenses, org and user account setup, and permissions assigned to user accounts.

## License Requirements

To access CRM Analytics Direct Data for Data 360 functionality in CRM Analytics, the following licenses must be provisioned in the same Salesforce org.

- CRM Analytics Plus license or CRM Analytics Growth license
- Data 360 license

For more information about CRM Analytics licenses, see [Learn About CRM Analytics Platform Licenses and Permission Sets](https://help.salesforce.com/articleView?id=bi_help_setup_general.htm&language=en_US).

## Enable CRM Analytics Direct Data for Data 360

- [Set up Data 360 in your Salesforce org](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-get-started.html).
- [Assign Users Data 360 Permission sets](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-get-started.html).
- Assign Users CRM Analytics Permissions.
    - Select the **CRM Analytics Plus User** or **CRM Analytics Growth User** permission sets for users to view data insights in CRM Analytics Direct Data.
    - Enable the Create and Edit CRM Analytics Dashboards permission for users to build dashboards and create insights in CRM Analytics Direct Data for Data 360.

## Direct Data for Data 360 Limits

## Query Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54619e133">Limit </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54619e136">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d54619e133 ">Maximum concurrent queries per tenant</td>

            <td data-label="Value" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d54619e136 ">See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&amp;language=en_US" target="_blank"><span>Data 360</span> Data 360 Limits and Guidelines</a>. </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d54619e133 ">Maximum number of API queries and SQL queries</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note CRM Analytics Direct Data for Data 360 uses the Connect REST API under the hood. Review the [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&language=en_US).

#### See Also

- [Enable CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_template_comms_consumer_enable_tcrm.htm&release=264.0.0&type=5 "Before you create an app from the Analytics for Communications - Consumer template, enable CRM Analytics in your Salesforce org.")
- [CRM Analytics Direct Data for Data 360 Tips and Limitations](https://help.salesforce.com/s/articleView?id=analytics.bi_direct_data_cdp_tips_considerations.htm&release=264.0.0&type=5 "It helps to be familiar with these tips and limitations when working with Direct Data for Data 360.")
- [Build Queries with Direct Data for Data 360](https://help.salesforce.com/s/articleView?id=analytics.bi_direct_data_cdp_calculatedinsight_eg.htm&release=264.0.0&type=5 "After you complete setup, CRM Analytics Direct Data for Data 360 lets you create and run queries on Data 360 records in real time. You can also build dashboard charts and tables based on these queries.")
- [Data 360 Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US)