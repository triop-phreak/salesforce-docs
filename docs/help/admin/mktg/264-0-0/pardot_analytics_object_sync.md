---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4addb2e6a9bd5c534d0e73cb55cfd0c2590db212befdcf180af7a4aea3424f5c
title: Object Sync for Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_analytics_object_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_object_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad0ca282f1dd5e60117ae5a0a557631565f07764131dfec9449ec2561a523a5f
description: If you use hundreds of custom prospect fields, it can take time to load and manipulate the data in CRM Analytics apps. If you have tens of millions of prospects, turning on Object Sync can improve load times. Object Sync gives you more control over how data is shared from Account Engagement and replication scheduling.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Object Sync for Account Engagement

If you use hundreds of custom prospect fields, it can take time to load and manipulate the data in CRM Analytics apps. If you have tens of millions of prospects, turning on Object Sync can improve load times. Object Sync gives you more control over how data is shared from Account Engagement and replication scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: B2B Marketing Analytics and B2B
              Marketing Analytics Plus in Lightning Experience</p>
            <ul>
              <li>B2B Marketing Analytics Plus is available in
                Salesforce <strong>Enterprise</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with <span>Account
                  Engagement <strong>Premium</strong> Edition</span>. Also available in <span>Account
                  Engagement <strong>Plus</strong> and <strong>Advanced</strong>
                  Editions</span> with the B2B Marketing Analytics Plus
                add-on.</li>
              <li>B2B Marketing Analytics is available in <span>Account Engagement <strong>Plus</strong>,
                  <strong>Advanced</strong>, and <strong>Premium</strong>
                  Editions</span>. Also available in <span>Account Engagement</span>
                <strong>Pro</strong> and <strong>Ultimate</strong> Editions with the
                B2B Marketing Analytics add-on.
              </li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>

Object Sync makes Account Engagement data available as objects in CRM Analytics. It works with any B2B Marketing Analytics or B2B Marketing Analytics Plus apps, but the functionality is slightly different between the features.

- In B2B Marketing Analytics, Object Sync replicates Account Engagement data into objects in CRM Analytics. You can choose which prospect custom fields to include during configuration.
- With B2B Marketing Analytics Plus, the Account Engagement data is already replicated into CRM Analytics objects. When Object Sync is enabled, you can control which custom fields are brought into the Prospect object.

- **[Considerations for Object Sync](https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_object_sync_considerations.htm&release=264.0.0&type=5)**  
    Object Sync improves performance in the CRM Analytics platform by updating prospect data separately from other large datasets. Before you use Object Sync with Account Engagement, review these considerations.
- **[Turn On Object Sync](https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_object_sync_enable.htm&release=264.0.0&type=5)**  
    To enable Object Sync, open Marketing Setup in Account Engagement.
- **[Remove Fields from Object Sync](https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_object_sync_delete_fields.htm&release=264.0.0&type=5)**  
    To remove your Object Sync custom fields from CRM Analytics, complete a few tasks in Salesforce and Account Engagement.
- **[Turn Off Object Sync](https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_object_sync_disable.htm&release=264.0.0&type=5)**  
    To disable Object Sync, deselect syncing fields, update settings, and turn off the feature in Marketing Setup.
- **[Prospect and Activity Dataset for Object Sync](https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_prospect_activity_dataset_osp.htm&release=264.0.0&type=5)**  
    To identify which content influences prospects in your sales funnel, add the optional Prospect and Activity dataset. Create a lens using this dataset to identify the individual prospect record that acted on a certain asset.