---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bba9386b6992ef9677a4fdd8f2861a8cdd811bcfd2bc220b56e9d914b43c3ffa
title: Manage a Marketing Site in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_marketing_site_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_marketing_site_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0147f359d7cc3c1f448666bf56085a56b050d91dc587ae9a8821e5810cedc75a
description: A marketing site hosts landing pages created in code view. Each org has a default site that's published automatically when the landing page goes live.
products:
  - Marketing
release: "264"
---
# Manage a Marketing Site in Marketing Cloud Next

A marketing site hosts landing pages created in code view. Each org has a default site that's published automatically when the landing page goes live.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43640e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43640e52 ">To edit marketing site settings and publish a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43640e52 ">Marketing Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note All Sites under Digital Experiences lists both Marketing Sites and Marketing Landing Pages. However, you can view and manage only a marketing site from the Marketing Sites tab.

Edit a marketing site's settings to control public access, languages, integrations, security, and the markup that applies to every page on the site. Changes take effect when you save and publish the site.

1. From the Marketing app, select the Marketing Sites tab.
2. Select the marketing site that you want to edit, and then click **Edit Settings**.
3. Select a tab and make your changes.
    1. On the General tab, turn on public access so that anyone can view and interact with the site without logging in, and review the published URL where the site is served.
    2. On the Languages tab, set the default locale and add the languages that the site supports. To publish a landing page in a language other than the default, add that language here and republish the site.
    3. On the Integrations tab, add and turn on integrations such as Data 360, a Data 360 Web Tracking Consent Banner, Google Analytics 4, and Meta Pixel.
    4. On the Security tab, set the Content Security Policy (CSP) security level, manage trusted sites for scripts, and configure clickjack protection, the cookie policy, and Lightning Web Security. To allow a script host, add a trusted domain and enter its URL.
    5. On the Advanced tab, edit the head markup that applies to every page on the site. Use the version history to review earlier versions of your settings and roll back if necessary.
4. Save your changes.
5. Publish the marketing site to make your changes live.

You receive an email when the site is live.