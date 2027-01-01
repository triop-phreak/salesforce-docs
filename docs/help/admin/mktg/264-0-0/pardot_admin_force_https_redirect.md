---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdb88dea1cf00c486855ae1f99ddebc59e92b527ba062ad234eee6286c7a71da
title: Enable or Disable HTTPS for Account Engagement Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_force_https_redirect.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_force_https_redirect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb7e5ed79fc09bf7a7685f906381487093ba4d85d563bcc8958810640a2b0b49
description: Browsers can request an SSL-enabled marketing asset over HTTP. To create a more secure browsing experience for your prospects, Account Engagement redirects these request to HTTPS for tracker domains that default to HTTPS. You can change this default behavior at any time.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enable or Disable HTTPS for Account Engagement Assets

Browsers can request an SSL-enabled marketing asset over HTTP. To create a more secure browsing experience for your prospects, Account Engagement redirects these request to HTTPS for tracker domains that default to HTTPS. You can change this default behavior at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22477e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22477e62 ">To force redirect HTTP requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22477e62 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

Before you enable this setting, make sure that all your assets and links use HTTPS. If your page contains mixed content, it doesn’t render correctly and your visitors receive security warnings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note This behavior is enabled by default in business units created after February 13, 2023.

1. Open the settings for your business unit.
    - In Account Engagement, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and then select **Settings**.
    - In the Lightning app, select **Account Engagement Settings**.
2. Click **Edit**.
3. Select or deselect **Force HTTPS: Redirect HTTP requests for assets to HTTPS**.
4. When prompted, confirm your selection, and then save your changes.