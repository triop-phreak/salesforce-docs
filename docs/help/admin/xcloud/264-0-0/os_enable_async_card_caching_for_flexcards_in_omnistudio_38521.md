---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 016d100564903b2337269f29703f930522b914643fd5e7a4b56558f91ff3e183
title: Enable Async Card Caching for Flexcards in Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_async_card_caching_for_flexcards_in_omnistudio_38521.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_async_card_caching_for_flexcards_in_omnistudio_38521.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b1abfa5c62f79e16eb0f3dc6c4a41c9f9f676569f2ec25365cfef331ebbcdbf
description: Use the Future Method to enable card caching to run in sync with the Flexcard UI in Omnistudio. Future method calls are async calls made by an Apex class.
products:
  - Omnistudio
release: "264"
---
# Enable Async Card Caching for Flexcards in Omnistudio

Use the Future Method to enable card caching to run in sync with the Flexcard UI in Omnistudio. Future method calls are async calls made by an Apex class.

See [Future Methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_invoking_future_methods.htm).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46351e42">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d46351e42 ">
              <p style="margin-bottom:0;">Beginning Winter '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to Setup, and search for and select **Omni Interaction Access Configuration**.
    
    ![Omni ­Interaction ­Access ­Configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omni_interaction_access_configuration.png)
2. To enable async card caching org wide:
    
    1. If an **Org\_Wide** record exists, click **Edit** for **Org\_Wide**, check **Enable Async Card Caching**.
    2. If an **Org\_Wide** record doesn’t exist, click **New Omni Interaction Access Configuration** to create a record, and check **Enable Async Card Caching**.
    3. Click **Save**.
3. To enable async card caching for a specific profile or user, perform the following tasks:
    
    1. Click **Edit** for that user or profile, such as Profile\_00eR0073900ZryF or User\_005R0963000bbZP.
    2. Check **Enable Async Card Caching**.
    3. Click **Save**.
4. To enable async card caching for a new user or profile, perform the following tasks:
    
    1. Click **New Omni Interaction Access Configuration** to create a record.
    2. Select **Profile** or **User** from the **Location** list.
        
        ![Omni ­Interaction ­Access ­Configuration Profile User](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omni_interaction_access_configuration_profile_user.png)
        
        - Select **Profile** to manage data sources for a specific profile, such as System Administrator.
        - Select **User** to manage data sources for a specific user, such as Jane Doe.
    3. Check **Enable Async Card Caching**.
    4. Click **Save**.