---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00b58be9a57532ca48cb643808d37ce07a4fda9dd901784a98094a6f491228c8
title: Customize Reports and Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customize_reports_and_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customize_reports_and_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f42cf3a58a72abd52ce2860d9e9bc65a18365fad63475e954465fc5df45270b
description: Set up reports and dashboards to deliver information to your users in the ways that work best for them.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Customize Reports and Dashboards

Set up reports and dashboards to deliver information to your users in the ways that work best for them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13275e61">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13275e61 ">To modify report and dashboard settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13275e61 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

To get to this page, from Setup, enter Reports in the Quick Find box, then select **Reports and Dashboards Settings**.

- **[Provide Convenience Features for Your Report and Dashboard Users](https://help.salesforce.com/s/articleView?id=xcloud.customize_reports_and_dashboards_ui_settings.htm&release=264.0.0&type=5)**  
    You can enable or disable several user interface features that may help your users get more out of reports and dashboards. These settings are for convenience and ease of use; they don’t affect the data returned in your reports and dashboards.
- **[Let Users Attach Files to Report Subscriptions](https://help.salesforce.com/s/articleView?id=xcloud.reports_subscribe_attachment_setup.htm&release=264.0.0&type=5)**  
    Let users who subscribe to reports choose to receive report results as a formatted spreadsheet (.XLSX) or a comma-separated (.CSV) file attached to the subscription email. The email itself includes the report name in the subject line, but there is no email body. Row-level record details are included in the attached file instead.
- **[Hide the Embedded Salesforce Classic Report Builder in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customize_reports_and_dashboards_lightning_report_builder.htm&release=264.0.0&type=5)**  
    Give your users the complete Lightning experience by hiding the embedded Salesforce Classic report builder.
- **[Let Users Subscribe to Report Notifications](https://help.salesforce.com/s/articleView?id=xcloud.customize_reports_and_dashboards_report_notifications.htm&release=264.0.0&type=5)**  
    Allow users to subscribe to reports to be notified whenever certain metrics meet conditions they specify.
- **[Customize Report and Dashboard Email Notifications](https://help.salesforce.com/s/articleView?id=xcloud.customize_reports_and_dashboards_email_settings.htm&release=264.0.0&type=5)**  
    Enable report and dashboard email notifications to allow all internal and community (portal) users specified as recipients to receive report and dashboard notifications. If this option isn’t enabled, only internal Salesforce users can receive the notifications. This option is available to Enterprise, Unlimited, and Performance Edition organizations that have a Customer Portal or partner portal set up as part of Experience Cloud.
- **[Custom Report Types](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&release=264.0.0&type=5)**  
    A report type defines the set of records and fields available to a report based on the relationships between a primary object and its related objects. Salesforce provides standard report types for objects. You can also create custom report types to include additional objects and fields that your users need to see in a report.
- **[Bulk Move Reports or Dashboards with Metadata API](https://help.salesforce.com/s/articleView?id=xcloud.bulk_move_reports_dashboards.htm&release=264.0.0&type=5)**  
    You can move reports or dashboards between folders and subfolders in Lightning Experience. If you want to move reports or dashboards in bulk, use Metadata API.
- **[Set Up Historical Trend Reporting](https://help.salesforce.com/s/articleView?id=xcloud.reports_historical_setup.htm&release=264.0.0&type=5)**  
    Historical trend reporting allows you to track how field values have changed over time.