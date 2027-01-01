---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 088ad0b9c73ea79d21c9122db064df58aa6e04d5437f1cfec2ea61ea3fe987d0
title: Enable Users to Copy Provider Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_provider_search_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 552b99114e6501cfe94bd0701821c722bef162f3457da611b50da6f710267868
description: Enable the action bar in Lightning App Builder so that your users can copy and share up to 50 provider search result records.
products:
  - Health
release: "264"
---
# Enable Users to Copy Provider Search Results

Enable the action bar in Lightning App Builder so that your users can copy and share up to 50 provider search result records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important These steps apply to Provider Search and Legacy Provider Search. If you use Provider Search with Criteria-Based Search and Filter, see [Configure Provider Search with Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_criteria_based.htm&release=264.0.0&type=5 "By using Provider Search with Criteria-Based Search and Filter, you can configure custom search criteria, search result filters, and the search result display. You can also customize search result actions. Users can search across a richer set of data and then copy records, create a report, and initiate a referral flow directly from search results.").

1. From the page that contains the Provider Search component, click the ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/admin_setup_gear_icon.png) icon and select **Edit page**.
2. Select the Provider Search component and in the configuration column, select **Show action bar**.
3. Save your changes.

You must search for providers and then select search results before the **Action** dropdown becomes active. The **Action** dropdown includes a **Copy Selected Records** option for sharing multiple provider search results. A Copy button (![Copy button icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/bi_dashboards_copy_icon.png)) also appears for each provider search record. You can also generate a report.

![Share Provider Search Results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/share_provider_search_results.png)