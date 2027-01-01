---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 311632834ace48365ab529fa57155198092bd5317656da87ae275a840f34dfce
title: Pause the Salesforce Connector v2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_v2_pause_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_v2_pause_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a806bc5ea099d1dc9439eeab4e4c1f113fc977b96ac15d43ead024aaedaab66a
description: An Account Engagement admin can pause syncing to make configuration or data changes that could impact the data that syncs. Pausing the connector temporarily stops the flow of data until you resume syncing. It doesn’t make any permanent changes and doesn’t archive your business unit.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Pause the Salesforce Connector v2

An Account Engagement admin can pause syncing to make configuration or data changes that could impact the data that syncs. Pausing the connector temporarily stops the flow of data until you resume syncing. It doesn’t make any permanent changes and doesn’t archive your business unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span> with Salesforce connector v2</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81255e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81255e60 ">To pause the Salesforce connector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81255e60 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

When you pause the connector, the following data stops syncing:

- ObjectChangeLog
- Custom objects
- Prospect (Lead and Contact) related objects
    - Campaign Member
    - Opportunity Contact Role
- Prospect Account (maps to Account object in Salesforce)
- Emails (sync to Task object in Salesforce)
- Opportunity

Some object data continues to sync when the connector is paused.

- Campaign
- User
- Metadata

Prospects can be manually synced with **Send to Pardot** on a lead or contact record.

1. Open the Connectors page.
    - In Account Engagement, select **Admin** and then select **Connectors**.
    - In the Lightning app, select **Account Engagement Settings** and then **Connectors**.
2. Click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) next to the Salesforce connector, and select **Pause Sync**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note If you use Marketing Data Sharing, make sure sharing rules are configured as expected before you resume syncing.

When you’re ready to begin syncing again, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) next to the Salesforce connector, and select **Resume Sync**.