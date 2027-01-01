---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab25001bde0ae7699b63730437602fd175f1c7d5cdae73c67be3422b9e68af29
title: Review Health Check Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_health_check_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_health_check_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9fc2f2ba0dfea02a2c9bf8b1c1ed240659a9a2cac7aaed2630ee19b9ca63f2a
description: The Health Check detail page in Security Center saves you time by aggregating multiple Health Check scores and settings in one place. From a parent tenant, you can see the average Health Check score for all connected tenants and individual tenant Health Check scores. Security Center stores Health Check settings for 6 months.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Review Health Check Data

The Health Check detail page in Security Center saves you time by aggregating multiple Health Check scores and settings in one place. From a parent tenant, you can see the average Health Check score for all connected tenants and individual tenant Health Check scores. Security Center stores Health Check settings for 6 months.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22977e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22977e75 ">To view Security Center pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22977e75 ">View Security Center Pages</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Security Center. Read about Security Insights, Data Classification, and Who Sees What Explorer in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

1. On the Summary page in the Security Center app, select the Configuration Metrics tile or **Configuration** in the navigation bar.
    
    The Configuration Metrics dashboard opens.
2. Click **Average Health Check Score**
    
    The Security Health Check detail page opens. The time series chart shows the average Health Check score for all connected tenants for the last 30 days.
3. To see the Health Check scores that contributed to a day’s average, enter a date in the Changes by Date field.
    
    A list view shows all Health Check scores for all connected tenants on that day. View risk scores by category, informational security setting counts, and per-tenant Health Check scores for all connected tenants. The Score Change Since Last Synced column shows whether a tenant’s Health Check score rose, fell, or remained the same since the last app update.
4. To see what settings contributed to a specific tenant’s Health Check score, select the value in that tenant’s Health Check Score column.
    
    A window opens showing all of that tenant’s High-Risk, Medium-Risk, Low-Risk, and Informational Security Settings for that day.
    
    ![A tenant's Health Check setting information displays inside the Security Center app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/historical_health_check_modal.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example Your organization has four tenants, and you want to see how your latest round of policy changes affects each tenant’s Health Check score. Instead of signing in to each tenant, you log in to your Security Center parent tenant and scan the Health Check page. You see that a few of your tenants’ Health Check scores fell by more than 10% since yesterday. It's possible that recent user or data access settings changes reduced those tenants’ security postures. In this situation, you click those tenants Health Check Score values and review their settings. Now that you know which settings contribute to lower scores, you take this information to your security team and discuss adjusting your new policies.