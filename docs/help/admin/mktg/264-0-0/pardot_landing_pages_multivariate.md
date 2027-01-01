---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0520eda118f6b2c17755125edc9dd86c473e421e61ea962c8d4c81d69c1524fc
title: Test Landing Page Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_landing_pages_multivariate.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_landing_pages_multivariate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4dcf046c3051680a879aa15301779573a63d8d3efed5c95d328d118f2e6a2b6
description: Multivariate tests let you compare the effectiveness of different landing pages over a time and determine the top performer. You can test classic and builder landing pages.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Test Landing Page Versions

Multivariate tests let you compare the effectiveness of different landing pages over a time and determine the top performer. You can test classic and builder landing pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104841e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104841e56 ">To create a multivariate test:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104841e56 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

Before you create a multivariate test, make sure that you’ve created the landing pages you want to test.

1. Open the Multivariate Tests page.
    - In Account Engagement, select **Marketing** | **Landing Pages** | **Multivariate Tests**.
    - In the Lightning app, select **Content** and then **Multivariate Tests**.
2. Click **\+ Add Multivariate Test**.
3. Name the test.
4. Choose a campaign.
5. Choose the landing pages that you want to compare, and adjust the page’s weight.
6. When finished, click **Create Multivariate Test**.

Copy the multivariate test’s link from the summary page, and use it instead of the individual landing page links. The multivariate link shows one of the selected landing pages to prospects. To test your multivariate test, clear your cookies after clicking the link, or use an incognito browser. To end a multivariate test, delete it.