---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 179b2ae1bb4ab88f7fd0f96fc406700d73cbcb56c714b3a47f17498155b400a2
title: Disable Clickjack Protection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_disable_clickjack.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_disable_clickjack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abe1c001c17df0766a5a1954ee4e91c04ae43adeba698a10b7fdc67161184606
description: When you disable clickjack protection, the Account Engagement tab displays normally, but disabling clickjack protection can make your Salesforce org less secure.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Disable Clickjack Protection

When you disable clickjack protection, the Account Engagement tab displays normally, but disabling clickjack protection can make your Salesforce org less secure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99105e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99105e41 ">To modify session security settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99105e41 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Session Settings in the Quick Find box, then select **Session Settings**.
2. In the Clickjack Protection section, deselect **Enable clickjack protection for customer Visualforce pages with headers disabled**.
3. Save your work.