---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bcb6d8c74d5ade60750f092987e9f7538f1df56ec8578f4ea92c0ccc8473020
title: Integrate Personalization with Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_marketing_cloud_account_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_marketing_cloud_account_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b797ca79bcdae258065890ef63cf17a086484bb7126ea6cf4ed3d9843ad129e6
description: Share data between Marketing Cloud Personalization and Marketing Cloud Account Engagement. Send segments and Open Time email components to Account Engagement. Receive ETL data feeds from Account Engagement for user, user attributes, and campaign events data.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Integrate Personalization with Account Engagement

Share data between Marketing Cloud Personalization and Marketing Cloud Account Engagement. Send segments and Open Time email components to Account Engagement. Receive ETL data feeds from Account Engagement for user, user attributes, and campaign events data.

## Integration Overview

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89031e41">Integration Feature </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89031e44">Description </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d89031e41 ">
              <p style="margin-bottom:0;">Direction</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89031e44 ">To and from Marketing Cloud Account Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d89031e41 ">Integration Type (Inbound)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89031e44 ">
              <p>Inbound data from Marketing Cloud Account Engagement:</p>
              <ul>
                <li>Feed</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d89031e41 ">Integration Type (Outbound)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89031e44 ">
              <p>Outbound data to Marketing Cloud Account Engagement: </p>
              <ul>
                <li>File-based</li>

                <li>Copy and paste Open Time Email HTML</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d89031e41 ">Data Synchronization</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89031e44 ">
              <p>Nightly or one-off file transfer</p>
              <p style="margin-bottom:0;">Open-time email is real time</p>
            </td>

          </tr>
        </tbody>
      </table>

## How Integration Works

 
| Type of Data | Description |
| --- | --- |
| Segment push | Use Personalization’s Segment Exporter Gear to push segments to the Personalization SFTP so you can pull them into Marketing Cloud Account Engagement for enhanced targeting. For more information, see [Export a Segment to the Marketing Cloud Personalization SFTP](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_sftp.htm&release=264.0.0&type=5 "Set up a nightly feed or a one-time export to synchronize segments with the Personalization SFTP. You can then use these segments in other systems to target cross-channel communications. For example, you can synchronize a segment to Marketing Cloud Engagement to target a specific group with an email communication."). |
| User and campaign data | Use Personalization’s ETL Integration to store users, user attributes, and campaign events, such as sends, opens, and clicks. For more information, see [About ETL Data Feeds](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration_about.htm&release=264.0.0&type=5 "Learn more about loading data into Marketing Cloud Personalization."). |
| Open-time email | Power Marketing Cloud Account Engagement email with 1:1 offers or content and product recommendations at open time. For more information, see [Create an Open Time Email Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_email_campaign_create.htm&release=264.0.0&type=5 "Generate a block of HTML code for an Open Time Email campaign and use it in your existing email marketing service to add personalized content for each recipient. After creating an Open Time Email campaign, you can clone it and reuse it with the same recipe for additional campaigns. You can also add exclusions and inclusions to your campaigns to tailor them to your overall email strategy."). |

#### See Also

- [Open Time Email Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_email_campaign.htm&release=264.0.0&type=5 "Use open time email campaigns to deliver personalized content and product recommendations each time a recipient opens an email. Using existing email campaigns that you send using your mail marketing service, Open Time Email campaigns deliver real-time personalized content to each member of your subscriber list.")
- [Market to Your Customers with Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.bundle_pardot_parent.htm&language=en_US)