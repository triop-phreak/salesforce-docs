---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94ce9bda1f6588b0ccb73755b1b58c76b3a75ade3df97880bd5012f01fa458f6
title: Clone a Personalization Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_datasets_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_datasets_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74b4c75b334084b7890452cc05dfc9e6d1a2c61a2ac63c1efeda5bfe720a5ecc
description: Datasets in Marketing Cloud Personalization are collections of events, catalog configurations, and user profiles that keep your Personalization data separate and organized. You can clone an existing Personalization dataset so that you don’t have to recreate all of its settings.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Clone a Personalization Dataset

Datasets in Marketing Cloud Personalization are collections of events, catalog configurations, and user profiles that keep your Personalization data separate and organized. You can clone an existing Personalization dataset so that you don’t have to recreate all of its settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16055e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16055e38 ">To clone a dataset:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16055e38 ">A role with Configure Dataset permissions</td>

          </tr>
        </tbody>
      </table>

1. Log in to Personalization.
2. Click the avatar icon (![Personalization Avatar Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_avatar_icon.png)) in the upper right corner of Personalization.
3. Select **Manage Datasets**.
4. Click the **Clone Dataset** icon for the dataset you want to clone.
5. In the **ID** field, enter a unique identifier for the dataset.
6. In the **Name** field, enter a display name for the dataset.
7. Review the information and ensure it’s correct because you can't edit a dataset after you create it.
8. To create the dataset, click **OK**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Campaign templates and Gears aren’t included in the cloning process.