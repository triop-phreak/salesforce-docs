---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb1a5e5523f6639526b7d4e31e732706b56da406f9ca6fd6d3ecdc9b0d7bd51d
title: Disable Platform Cache for Flexcards in Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_disable_platform_cache_for_flexcards_in_omnistudio_38435.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_disable_platform_cache_for_flexcards_in_omnistudio_38435.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41aa32d58b7a67e5764b342ab9323ba786b8c2aceeeccf45421ef70732482924
description: To get the latest available data from the database, disable caching for all Flexcards in Omnistudio. Flexcards, custom labels, and profile data load from the VlocityMetadata partition of the Platform Cache when the card is active and viewed from a record page or a community page by the end user.
products:
  - Omnistudio
release: "264"
---
# Disable Platform Cache for Flexcards in Omnistudio

To get the latest available data from the database, disable caching for all Flexcards in Omnistudio. Flexcards, custom labels, and profile data load from the **VlocityMetadata** partition of the Platform Cache when the card is active and viewed from a record page or a community page by the end user.

To confirm your org has enough space allocated to the **VlocityMetadata** partition or to allocate more space, see [Allocating Space in the Platform Cache Partitions](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_allocate_org_cache_hv.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19512e48">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d19512e48 ">
              <p style="margin-bottom:0;">Beginning Winter '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to Setup, and search for and select **Omni Interaction Access Configuration**.
    
    ![Omni ­Interaction ­Access ­Configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omni_interaction_access_configuration.png)
2. To disable cache across all users and profiles:
    
    1. If an **Org\_Wide** record exists, click **Edit** for **Org\_Wide**, check **Disable Card Cache**.
    2. If an **Org\_Wide** record doesn’t exist, click **New Omni Interaction Access Configuration** to create a record, and check **Disable Card Cache**.
    3. Click **Save**.
3. To disable caching for a specific user or profile that already exists, perform the following tasks:
    
    1. Click **Edit** for that user or profile, such as Profile\_00eR0073900ZryF or User\_005R0963000bbZP.
    2. Check **Disable Card Cache**.
    3. Click **Save**.
4. To disable caching for a new user or profile, perform the following tasks:
    
    1. Click **New Omni Interaction Access Configuration** to create a record.
    2. Select **Profile** or **User** from the **Location** list.
        
        ![Omni ­Interaction ­Access ­Configuration Profile User](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omni_interaction_access_configuration_profile_user.png)
        
        - Select **Profile** to manage data sources for a specific profile, such as System Administrator.
        - Select **User** to manage data sources for a specific user, such as Jane Doe.
    3. Check **Disable Card Cache**.
    4. Click **Save**.