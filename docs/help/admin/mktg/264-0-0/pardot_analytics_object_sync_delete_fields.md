---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb4f173f9342e76b51df476a87a1d6f4a6fd2ef3d5a5ccf016a275beecbf5b18
title: Remove Fields from Object Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_analytics_object_sync_delete_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_object_sync_delete_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36f19b9be9c962369b927c91adc82ac00d191edfc225772ff3dc4f26a6ca2be0
description: To remove your Object Sync custom fields from CRM Analytics, complete a few tasks in Salesforce and Account Engagement.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Remove Fields from Object Sync

To remove your Object Sync custom fields from CRM Analytics, complete a few tasks in Salesforce and Account Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: B2B Marketing Analytics and B2B Marketing Analytics Plus in
                Lightning Experience</p>
              <ul>
                <li>B2B Marketing Analytics Plus is available in Salesforce <strong>Enterprise</strong>,
                  <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Account
                    Engagement <strong>Premium</strong> Edition</span>. Also available in <span>Account
                    Engagement <strong>Plus</strong> and <strong>Advanced</strong>
                    Editions</span> with the B2B Marketing Analytics Plus add-on.
                </li>
                <li>B2B Marketing Analytics is available in <span>Account Engagement <strong>Plus</strong>,
                    <strong>Advanced</strong>, and <strong>Premium</strong>
                    Editions</span>. Also available in <span>Account Engagement</span> <strong>Pro</strong> and <strong>Ultimate</strong> Editions
                  with the B2B Marketing Analytics add-on.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

A custom field can’t be deleted if it’s referenced in a dataflow or app. When you sync, we notify you if a field is in use.

1. In Marketing Setup, enter Object Sync in the Quick Find box and select **Object Sync**.
2. Click **Select Custom Fields**.
3. On the Object Sync Settings page, mark the field you want to remove, set it to **Exclude**, and click **Go**.
    
    If a field has been deleted in Account Engagement, it doesn’t appear on this settings page.
4. On the Marketing Setup page, click **Sync Now**.
5. From Analytics Studio, open Data Manager and select the **Connect** tab.
6. In the B2BMktProspect object, deselect the field you want to delete and save your work.

After you complete these steps, the field is queued for removal. Queued fields count toward your allocations until the system deletes them. This lag can cause field creation errors in business units that are approaching field limits. To request immediate removal, contact Salesforce Customer Support.