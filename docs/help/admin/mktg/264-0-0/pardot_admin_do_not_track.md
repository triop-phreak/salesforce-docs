---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e207d742e87128f14c1498fe181805cbcd553953c0aab9be30bb5318d6d9fa7
title: Enforce Browser Do-Not-Track Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_do_not_track.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_do_not_track.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20dbe74b07640f539873ea081a76f9de80decf19c4aa5a09084f5bcbed112fad
description: Browsers with Do Not Track enabled don’t allow a third party to capture activities on one site and use them on another site. The tracking code used by Account Engagement is first party, so it doesn’t honor do-not-track settings by default. You can change this behavior in your account settings.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enforce Browser Do-Not-Track Settings

Browsers with Do Not Track enabled don’t allow a third party to capture activities on one site and use them on another site. The tracking code used by Account Engagement is first party, so it doesn’t honor do-not-track settings by default. You can change this behavior in your account settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51729e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51729e59 ">To edit account settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51729e59 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

When you honor a browser’s Do Not Track setting, Account Engagement doesn’t track certain prospect activities.

- Page views
- Form and landing page views
- File downloads
- Custom redirect clicks.

Form submissions, email opens, and clicks are still tracked.

1. Navigate to the Account page, and open it for editing.
2. Scroll to Honor Do Not Track (DNT) Header, and select **Enabled**.
3. Save your changes.