---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f6caf8ad8819117520a3aa5caf5354882763d2e28d3b33c01809badf183da44
title: Automatically Secure New Tracker Domains with SSL Certificates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_tracker_domain_ssl_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_tracker_domain_ssl_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bc3055edbab1a284ffdbe741c2c4fc3870b7cb08afe87029944ccd06aa8178a
description: To automatically secure all new tracker domains, enable SSL when you validate your domain. For business units created after February 15, 2021, this behavior is enabled by default and can’t be changed.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Automatically Secure New Tracker Domains with SSL Certificates

To automatically secure all new tracker domains, enable SSL when you validate your domain. For business units created after February 15, 2021, this behavior is enabled by default and can’t be changed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35570e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35570e56 ">To enable SSL for tracker domains:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35570e56 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note This process secures all tracker domains you create in the future. If you have existing unsecured domains, you must manually enable SSL certificates for them.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_important.png)

Important Make sure that all your assets and links use HTTPS. When a domain defaults to HTTPS and tries to serve unsecured content, visitors receive security warnings and the page doesn't render correctly.

1. Open the settings for your business unit.
    - In Account Engagement, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and then select **Settings**.
    - In the Lightning app, select **Account Engagement Settings**.
2. Select **Create SSL certificate for newly validated tracker domains**.
3. Save your changes.