---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f57b74f11fe0d7a6f3b8146669e934866e6142c68fba0a5e0b74f1fb6d89642
title: Add a Personalization Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_datasets_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_datasets_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41320d655a1b92d4f00801b6064d8ee1e24dc918aed3d2c971befb078013deb7
description: Datasets in Marketing Cloud Personalization are collections of events, catalog configurations, and user profiles that keep your Personalization data separate and organized.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Add a Personalization Dataset

Datasets in Marketing Cloud Personalization are collections of events, catalog configurations, and user profiles that keep your Personalization data separate and organized.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37181e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37181e38 ">To add a dataset:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37181e38 ">A role with Configure Dataset permissions</td>

          </tr>
        </tbody>
      </table>

1. Log in to Personalization.
2. Click the avatar icon (![Personalization Avatar Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_avatar_icon.png)) in the upper right corner of Personalization.
3. Select **Manage Datasets**.
4. Click **+Dataset**.
5. In the **ID** field, enter a unique identifier for the dataset.
6. In the **Name** field, enter a display name for the dataset.
7. Select the **Dataset Type**: Production, Staging, QA, or Development.
8. If you have B2B Detect and want to track accounts in addition to users, select **Enable Track Accounts**. Otherwise, the dataset tracks only users.
9. Review the information and ensure it’s correct because you can't edit a dataset after you create it.
10. Click **OK**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note When you delete a dataset, none of the data within it can be recovered.

#### See Also

- [B2B Detect](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_b2b_detect.htm&release=264.0.0&type=5 "B2B Detect lets you access firmographic data about your users, such as their industry, beginning with their first interaction. The addition of firmographic data allows Marketing Cloud Personalization to provide more targeted personalization to your accounts and their users.")