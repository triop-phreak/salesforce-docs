---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eca39430dd21870be1147f01980b114ed0567e7a1ba6a7942e7fe5319f00ee25
title: Configure Data 360 Storage for Sales Email Engagement Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_setup_configure_data_cloud_storage_engagement_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_setup_configure_data_cloud_storage_engagement_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 728842bb68be5d27b01e34e4c8c050727f6406ac1def8314734dceabb3269d23
description: Store sales email engagement data in Data 360 to trigger automated journeys, personalize content, and track consolidated email engagement activity alongside marketing activity history.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Configure Data 360 Storage for Sales Email Engagement Data

Store sales email engagement data in Data 360 to trigger automated journeys, personalize content, and track consolidated email engagement activity alongside marketing activity history.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90032e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90032e83 ">To set up Sales Engagement and Einstein Activity Capture:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90032e83 ">Customize Application AND Modify All Data </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90032e83 ">To deploy the data kit in Sales Engagement Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90032e83 ">Sales Engagement Cadence Creator and Sales Engagement User</td>

          </tr>
        </tbody>
      </table>

After you complete the setup, Data 360 creates an ingestion connector and deploys a data kit asynchronously. Data 360 usage consumes credits.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Deploy the data kit from within Sales Engagement Settings to avoid mismatches with the ingestion connector name.

1. From Setup, in the Quick Find box, enter Sales Engagement, and then select **Sales Engagement Settings**.
2. From the **Automate** tab, turn on Sales Engagement if you haven't already.
3. Go to Einstein Activity Capture Settings and confirm that it's configured for email syncing.
4. On the **Automate** tab, go to Track Performance and Success, and then expand the **Unify Email Engagement Data** section.
5. Turn on Data 360.
6. In Create Connector and Deploy Data Kit, click **Deploy**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The data kit deploys to the default data space.

After deployment completes, email engagement data syncs to Data 360 and is available alongside marketing engagement data.

#### See Also

- [Considerations for Storing Sales Engagement Data in Data 360](https://help.salesforce.com/s/articleView?id=sales.hvs_considerations_sales_engagements_data_360.htm&release=264.0.0&type=5)