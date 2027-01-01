---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12dca4b802d54717090004ea32170babd50e406572eb7a8d7fe074f94cefb006
title: Considerations for Object Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_analytics_object_sync_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_object_sync_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d692f7b438edb5fdc9c4343e8bb105f3afb2f11d2a83b7f7001447e5ac61a77c
description: Object Sync improves performance in the CRM Analytics platform by updating prospect data separately from other large datasets. Before you use Object Sync with Account Engagement, review these considerations.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Object Sync

Object Sync improves performance in the CRM Analytics platform by updating prospect data separately from other large datasets. Before you use Object Sync with Account Engagement, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: B2B Marketing Analytics and B2B Marketing Analytics Plus in Lightning Experience</p>
            <ul>
              <li>B2B Marketing Analytics Plus is available in Salesforce <strong>Enterprise</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Account
                  Engagement <strong>Premium</strong> Edition</span>.
                Also available in <span>Account
                  Engagement <strong>Plus</strong> and <strong>Advanced</strong>
                  Editions</span> with
                the B2B Marketing Analytics Plus add-on.
              </li>
              <li>B2B Marketing Analytics is available in <span>Account Engagement <strong>Plus</strong>,
                  <strong>Advanced</strong>, and <strong>Premium</strong>
                  Editions</span>.
                Also available in <span>Account Engagement</span> <strong>Pro</strong> and <strong>Ultimate</strong> Editions with the B2B
                Marketing Analytics add-on.</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Best Practices

- If you plan to disable Object Sync, we recommend that users delete apps that were created while the feature was turned on. Recreate the apps after sync is disabled to ensure that the correct dataflows are used and that queries work correctly.
- Data Sync is required.
- For best performance, consider scheduling replication at different times for different objects.
- To get complete data, schedule a periodic full sync for the five B2B Marketing objects: B2BMktObjectTag, B2BMktProspect, B2BMktProspectAccount, B2BMktProspectStage, and B2BMktVisitor.
- Updates to this feature sometimes include field name changes that require edits to users’ queries. Always review release notes for the latest information.

## Availability

- Object Sync is available to use with B2B Marketing Analytics and B2B Marketing Analytics Plus and can be used with multiple business units.
- Salesforce Professional Edition isn’t supported. If you try to enable Object Sync in Professional Edition, an error appears.
- Data preview is unavailable on these objects: B2BMktObjectTag, B2BMktProspectAccount, B2BMktProspectStage, B2BMktVisitor.
- The B2BMktVirtualObjectField is used for internal purposes, and can’t be selected in the Data Manager.
- After you turn on Object Sync, data is limited to three years and can affect some field values. For example, when a visitor record is older than three years, and the prospect record is newer, Prospect Velocity appears negative.
- The custom field data types “textarea” and “CRMuser” can’t be synced to CRM Analytics, so they don’t appear on the custom field selection page.

## Making Changes

- When you exclude a custom prospect field, it isn’t removed from the dataset. After you remove a custom field, it’s queued for removal and counts toward your allocations until it’s deleted. This delay can cause field creation errors. To request immediate removal, contact Salesforce Customer Support.
- After the admin syncs changes, users whose apps use this dataset must reconfigure their apps to receive the updates.
- Each time a custom prospect field is added or changed in Account Engagement, an admin must resync on the Marketing Setup page.

## Data Allocations

- When you create or reconfigure a B2B Marketing Analytics app, it can take up to 24 hours for new data to become available.
- Object Sync can sync a limited number of custom fields: 500 for Enterprise Edition users and 800 for Unlimited Edition users. Each custom field in a business unit counts toward this limit.
- Text field values are truncated at about 2,000 characters.
- Prospect data is limited to three years.