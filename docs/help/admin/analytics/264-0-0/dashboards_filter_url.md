---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a17ab2daa8402eb3d5e10030dbada7d7277ce088a5d7cf5bbc19d8a39f1c70e8
title: Filter Dashboards with URL Parameters in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_filter_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_filter_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 209c097921b3db3deacbd39ffdfb876570e27cf5150788d81c5ac019fdd61f81
description: There’s no need to set up the same filters each time you view your dashboard in Lightning Experience. Create a custom URL that includes the filter values. Then when you access the URL, your dashboard opens with the filters already set. For example, you can customize your Opportunity Stages dashboard with a different URL for each account owner. Or you can create a URL to zero in on the closed deals for a particular account.
products:
  - Cross Cloud
release: "264"
---
# Filter Dashboards with URL Parameters in Lightning Experience

There’s no need to set up the same filters each time you view your dashboard in Lightning Experience. Create a custom URL that includes the filter values. Then when you access the URL, your dashboard opens with the filters already set. For example, you can customize your Opportunity Stages dashboard with a different URL for each account owner. Or you can create a URL to zero in on the closed deals for a particular account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d62502e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62502e59 ">To add filters to dashboards you created:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62502e59 ">Run Reports AND Create and Customize Dashboards</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62502e59 ">To add filters to dashboards you created in public folders:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62502e59 ">Edit My Dashboards OR Manage Dashboards in Public Folders</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62502e59 ">To add filters to dashboards you didn’t create:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62502e59 ">Manage Dashboards in Public Folders</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62502e59 ">To add filters to dynamic dashboards:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62502e59 ">Manage Dynamic Dashboards</td>
          </tr>
        </tbody>
      </table>

1. Start with a dashboard that includes the filters and values that you want to make available using the custom URL.
2. Obtain the base URL for the filtered dashboard in either of the following ways:
    
    | Starting from | What to do |
    | --- | --- |
    | Analytics tab | Open the dashboard from the Analytics tab. Click **Share** ![Share icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/bi/bi_explorer_share_icon.png). A window opens to show the URL. Select the URL text and copy it to a text file. |
    | Dashboards tab | Open the dashboard. Copy the URL from your browser’s address bar and paste it into a text file. |
3. Add the filter to the end of the URL. For example, the following URL sets Stage (the first filter, or fv`0`) to Closed Won and Account Name (the second filter, or fv`1`) to Acme.
    
    `https://MyDomainName.my.salesforce.com/lightning/r/Dashboard/01ZRM0000005jrv2AA/view?queryScope=userFolders**&fv0=Closed%20Won&fv1=Acme**`
    
    1. The `&` indicates a new parameter in the URL. If the base URL doesn’t already include a ? to indicate other parameters, use ? instead of `&`.
    2. fv0 — fv stands for "filter value." The number represents the order in which the filter appears in the dashboard. The first filter is `0`, the second filter is `1`, and the third is `2`.
    3. \=Closed%20Won — Specifies the filter value. The parameter value must be URI encoded, which means that certain characters (such as spaces) must be written in a format that URLs can understand. For the filter value “Closed Won”, the space (' ') between "Closed" and "Won" becomes `%20` when it’s URI encoded.
4. Navigate to the dashboard URL with the parameter appended.

When the dashboard opens, it opens with filter values applied.

These limitations apply to dashboard filter URLs:

- Dashboard filter URLs with the `equals` operator are supported, but you can't create filter URLs with other operators such as `less than`, `starts with`, or `contains`.
- You can’t change the field being filtered using URL parameters.
- You can assign at most one value per filter. For example, you can include fv0=Acme in a filter URL but not fv0=Acme&fv0=Universal.
- You can't add new filters to dashboards using filter value URL parameters. You can only modify existing filters.
- You can’t delete filters from dashboards using filter value URL parameters. Setting a blank value filters by no text or numerals, but doesn’t remove the filter.
- Dashboard filter URLs aren't supported in Salesforce Classic.
- Dashboard filter URL parameters, such as fv0 and fv1, accept only values that are preconfigured in the dashboard's filter options. If you pass dynamic or arbitrary values that aren't in the filter options list, an invalid URL error appears. This behavior differs from report filter URL parameters, which accept valid values dynamically without preconfiguration.