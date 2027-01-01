---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0992efa3ef20158ebad122ff1240e3669f60ec2d75e1f1cb52e60c1373ef723d
title: Mobile App Configuration for Life Sciences Next Best Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_next_best_actions_database_schema_metadata_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_actions_database_schema_metadata_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a39a6092e5892707c0c2334282e322354469bb473d2ae59bd7f016d1ad81786e
description: Configure the required mobile metadata cache settings to support the Life Sciences Next Best Action experience in the Life Sciences Cloud Mobile app.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Life Sciences Next Best Action

Configure the required mobile metadata cache settings to support the Life Sciences Next Best Action experience in the Life Sciences Cloud Mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174631e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174631e64 ">To set up next best actions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174631e64 ">Life Sciences Commercial Admin</td>

        </tr>
      </tbody>
    </table>

## Required Metadata Cache for Life Sciences Next Best Action

Configure and validate the object metadata cache settings for these objects, and ensure that they're assigned to the appropriate profiles.

 
| **Object** | **Type** |
| --- | --- |
| Account | Data |
| Visit | Data |
| LifeScienceEmail | Data |
| TerritoryAcctRcmdAction | Data |

Generate the metadata cache to ensure that the saved changes are applied to the Life Sciences Cloud mobile app. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&type=5&language=en_US).