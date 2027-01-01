---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78128a6371776d013b277f715a7cfec50bc7b185ef2f4fa6b6612b287bf9396d
title: Set Up Rule Violation Analytics for Field Service (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_rule_violation_analytics_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_rule_violation_analytics_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 053dfcc4c770d8302faa7f38ed2e426bffeac6da2d990dfaf9994d876f3f1e49
description: Enable Rule Violation Analytics and learn about its limitations and considerations.
products:
  - Field Service
release: "264"
---
# Set Up Rule Violation Analytics for Field Service (Beta)

Enable Rule Violation Analytics and learn about its limitations and considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d90170e78">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90170e78 ">To enable Rule Violation Analytics:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90170e78 ">Field Service and Data 360 are enabled</td>

            </tr>
          </tbody>
        </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Before you enable Rule Violation Analytics, make sure that you meet these requirements.

- Field Service is enabled.
- All Enhanced Scheduling and Optimization requirements are met.
- Enhanced Scheduling and Optimization is enabled.
- Data 360 is enabled.
- Data Cloud Home Org for Field Service is enabled.

1. For this beta feature, you must enable beta connectors to unify your data within Data 360.
    1. From Setup, in the Quick Find box, enter Data Cloud, and then select **Feature Manager**.
    2. Under Available Features, find **Connectors (Beta)** and click **Enable**.
2. Enable data ingestion from Enhanced Scheduling and Optimization.
    1. From Setup, in the Quick Find box, enter Salesforce Go, and then search for **Data Cloud Home Org for Field Service**.
    2. In the Complete the Basic Steps section, turn on **Ingest Data from Enhanced Scheduling & Optimization**.

## Rule Violation Analytics Limitations and Considerations

Review the limitations and considerations of Rule Violation Analytics.

- Rule Violation Analytics doesn’t support operations related to unscheduling and bulk scheduling.
- The data ingestion interval for rule violations into Data 360 is non-configurable and occurs approximately every hour.
- Rule Violation Analytics data retention follows the standard Data 360 retention policies.
- Rule Violation Analytics can be turned off after being enabled through Salesforce Go. However, once it’s turned off, you can't re-enable it.

#### See Also

- [Discover and Set Up Field Service Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&release=264.0.0&type=5 "Explore, set up and configure, and monitor usage of Field Service features in one streamlined setup location.")
- [Schedule Smarter, Not Harder with Enhanced Optimization Insights](https://help.salesforce.com/s/articleView?id=service.fs_es_insights_setup.htm&language=en_US)
- [Set Up and Maintain Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm&language=en_US)
- [Data to Decisions: Data 360 and Tableau Next](https://help.salesforce.com/s/articleView?id=data.c360_a_datacloud_tableaunext.htm&language=en_US)
- [Limits and Limitations for Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_available_limits.htm&release=264.0.0&type=5 "Learn about the Enhanced Scheduling and Optimization limits and limitations.")