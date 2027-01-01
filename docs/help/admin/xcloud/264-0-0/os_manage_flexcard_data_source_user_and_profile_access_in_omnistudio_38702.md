---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e8f81885b040e638a0c419953257808cbd9aaffcd34b520e1edf9dd6898da56
title: Manage Flexcard Data Source User and Profile Access in Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_manage_flexcard_data_source_user_and_profile_access_in_omnistudio_38702.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_manage_flexcard_data_source_user_and_profile_access_in_omnistudio_38702.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d4fa72d6ff1574abdfbd8a77f99ef63e780a3590230be508ad4a2873806b9b5
description: Enable or disable specific Flexcard data sources for an Omnistudio profile or user. For example, prevent admins with limited permissions from using more complex data sources like an Apex REST or Apex Remote.
products:
  - Omnistudio
release: "264"
---
# Manage Flexcard Data Source User and Profile Access in Omnistudio

Enable or disable specific Flexcard data sources for an Omnistudio profile or user. For example, prevent admins with limited permissions from using more complex data sources like an Apex REST or Apex Remote.

To enable or disable access to data sources org wide, see [Manage Flexcard Data Source Org Access in Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_manage_flexcard_data_source_org_access_in_omnistudio_38656.htm&release=264.0.0&type=5 "Enable or disable specific Flexcard data sources in Omnistudio for your entire org. By default, all data source types are enabled for an organization.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46938e45">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d46938e45 ">
              <p style="margin-bottom:0;">Beginning Winter '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to Setup, and search for and select **Omni Interaction Access Configuration**.
    
    ![Omni ­Interaction ­Access ­Configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omni_interaction_access_configuration.png)
2. Click **New Omni Interaction Access Configuration** to create a record for a specific user or profile.
3. Select **Profile** or **User** from the **Location** list.
    
    ![Omni ­Interaction ­Access ­Configuration Profile User](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omni_interaction_access_configuration_profile_user.png)
    
    - Select **Profile** to manage data sources for a specific profile, such as System Administrator.
    - Select **User** to manage data sources for a specific user, such as Jane Doe.
4. Check or uncheck the checkbox for each data source that you want to enable or disable.
5. Click **Save**.