---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e779cd99246cdb936a57646d6ff9dd1fc55c39db461bdf3880cf0eda84c81cb
title: Create Your Own Custom Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_custom_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_custom_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9182f1339faa1e5d45845cfa44c97a3c9b8175176bb2a6dbd282a3be9f29101c
description: Monitor vital data and bolster your organization's security posture by creating your own custom metrics that you can monitor from your Security Center dashboard.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create Your Own Custom Metrics

Monitor vital data and bolster your organization's security posture by creating your own custom metrics that you can monitor from your Security Center dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40601e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40601e64 ">To view Security Center pages:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40601e64 ">View Security Center</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40601e64 ">To create and edit custom metrics:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40601e64 ">Manage Security Center</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Security Center. Read about Security Insights, Data Classification, and Who Sees What Explorer in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

1. Create a custom object with custom fields.
    
    See [Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&type=5&language=en_US).
2. Ensure your custom object’s fields match the fields of the data source that you want to see represented in Security Center.
3. Create a custom date/time field named RecordProductionDate with the `required` attribute checked in order for Security Center to process the data.
    
    This field indicates the time when the record was created at the source.
4. Create a text field with a length of 15 named TenantId with the `required` attribute checked.
    
    You can utilize this field on your custom object to track metric data across multiple tenants.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Security Center will only process records which have this field set to either a Parent or Child tenant.
5. Add data to the custom object.
6. Go to the Custom Metrics tab.
7. Click **New Custom Metrics**.
8. Enter the name for the new custom metric and pick the custom object from which you would like to view data.
    
    ![New custom metric modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_custom_metric.png)
9. Select the metric section you would like your custom metric to appear in.
    
    After the metric data is inserted into the custom object it can be viewed after 24 hours in your Security Center chart library just like other metrics.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note You can manually update the data from the custom metric detail page.
10. Configure the fields from the custom object that will display on the metric detail page in Security Center. You can opt to have Security Center process changes for your metric by selecting the **Diff** display type.
11. To view your custom metric, go to the Security Landscape menu on your Security Center dashboard page.

Maintain the custom object for your custom metric. Security Center processes the records every 24 hours.