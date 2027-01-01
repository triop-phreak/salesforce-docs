---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56e2dd114791ed2d72428b0347479e2c454087fb14d3e94af6de5d078036f3a8
title: Link a Dashboard Widget to a Website or Salesforce Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_link_from_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_link_from_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fdf7d8eaee572091368c09f1d55c2574a4a937f76d03a5df2801725c7322932
description: After giving dashboard viewers insights about their business, drive them to take the next step by providing one-click access to Salesforce records or websites.
products:
  - Cross Cloud
release: "264"
---
# Link a Dashboard Widget to a Website or Salesforce Record

After giving dashboard viewers insights about their business, drive them to take the next step by providing one-click access to Salesforce records or websites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60150e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60150e56 ">To link from dashboard widgets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60150e56 ">Create and Customize Dashboards</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60150e56 ">To link from dashboard widgets in dynamic dashboards:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60150e56 ">Manage Dynamic Dashboards</td>
          </tr>
        </tbody>
      </table>

Linking from dashboard widgets helps viewers turn insights into actions.

1. Add a dashboard widget by clicking **\+ Widget**, or edit an existing one by clicking **![the pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_pencil.png)** on the widget.
2. From the Add Component or Edit Component menu, in **Custom Link**, enter a link destination.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_important.png)
    
    Important
    
    Depending on whether you link to a destination in Salesforce or to another website, the destination you enter in **Custom Link** must follow certain conventions. Unless you append `https://` or `http://` or `www.`, the destination you enter gets pasted to the end of your Salesforce org’s domain (for example, `https://MyDomainName.my.salesforce.com/`). If you enter `abc`, then your component links to `https://MyDomainName.my.salesforce.com/abc`. Appending `https://` or `http://` or `www.` lets Salesforce recognize that you intend to link to a specific website.
    
    This convention means that linking to `heroku.com` doesn’t take you to the Heroku website. Instead, it navigates you to `https://MyDomainName.my.salesforce.com/heroku.com`. To navigate to the Heroku website, enter `https://www.heroku.com/`.
    
    Example: Link Somewhere Inside Salesforce
    
    To link to the Opportunities tab, enter `/lightning/o/Opportunity/list`.
    
    Example: Link to Another Website
    
    To link to Heroku, as described in the prior note, enter `https://www.heroku.com/`.
3. To add a tooltip, select **URL** from the Link To menu, and go to Tooltip.
    1. **None** disables the tooltip when hovering over the link widget. **Default** displays a link to an external url. **Custom** displays user-defined text. The tooltip isn't displayed if no text is added.
4. If adding a widget, click **Add**. Or, if editing an existing widget, click **Update**.
5. Click **Save**.

After dashboard viewers expand your linked widget, they can visit the link by clicking **![Visit link icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_dashboards_custom_link.png)**.