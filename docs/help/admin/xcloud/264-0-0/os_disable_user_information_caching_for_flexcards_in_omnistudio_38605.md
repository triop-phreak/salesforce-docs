---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 806b3b954d38ba3b40da92adff1cd310f47c1f0a05f69c5f8ca5102ead383b29
title: Disable User Information Caching for Flexcards in Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_disable_user_information_caching_for_flexcards_in_omnistudio_38605.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_disable_user_information_caching_for_flexcards_in_omnistudio_38605.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13d46179db0739b12165ab5b93bde3bdaa4089c5f77471477f125b6098f74758
description: Disable user information caching in the session cache for Flexcards in Omnistudio. Flexcards keep stored user profile data on the VlocityMetadata partition of the Platform Cache. The Cards.UserTrigger caches the user after their information updates, and removes the cached user after the user is disabled or deleted.
products:
  - Omnistudio
release: "264"
---
# Disable User Information Caching for Flexcards in Omnistudio

Disable user information caching in the session cache for Flexcards in Omnistudio. Flexcards keep stored user profile data on the **VlocityMetadata** partition of the Platform Cache. The `Cards.UserTrigger` caches the user after their information updates, and removes the cached user after the user is disabled or deleted.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42868e41">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d42868e41 ">
              <p style="margin-bottom:0;">Beginning Winter '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to Setup, and search for and select **Omni Interaction Configuration**.
    
    ![Omni Interaction ­Configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omni_interaction_configuration.png)
2. Click **New Omni Interaction Configuration** and perform the following tasks:
    
    1. In **Label**, enter **Cards.UserTrigger**.
    2. **Name** populates automatically. Don’t edit.
    3. In **Value**, enter true.
    4. Click **Save**.
    
    ![Omni Interaction ­Configuration disable user caching](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omni_interaction_configuration_disable_user_caching.png)
3. View **Cards\_UserTrigger** listed on the Omni Interaction Configuration page.
    
    ![Omni Interaction ­Configuration user caching](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omni_interaction_configuration_user_caching.png)