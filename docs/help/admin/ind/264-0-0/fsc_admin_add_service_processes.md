---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84a183d22f9cb8667b6714ddc7d281ec4c6667de0148ee9145d695d3b62d345c
title: Deploy Pre-Configured Service Processes in Financial Services Client Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_add_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 379cccd2db1305439ce2ff9fc1391c03792ad2f8f68aa0ba7fe0c13b5c8c22ab
description: Add pre-configured service processes in the portal’s action launcher component to let your users easily create service requests.
products:
  - Financial Services
release: "264"
---
# Deploy Pre-Configured Service Processes in Financial Services Client Portal

Add pre-configured service processes in the portal’s action launcher component to let your users easily create service requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where <span>Financial Services Cloud</span> license is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d196137e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196137e57 ">To customize a Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196137e57 ">
              <p>Be a member of the portal AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the portal AND View Setup and Configuration AND an Experience Cloud admin,
                publisher, or builder in that portal</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you can add the service processes, ensure you’ve configured the needed pre-built service processes in Salesforce.

1. Create an action launcher deployment to add the OmniScripts or intake forms of the service processes. For example, to add Address Update and Fee Reversal service processes to the portal’s action launcher, add the **/FSCAddressUpdate/CreateRequest/English** and **/FSC/FeeReversal/English** OmniScripts in your deployment.
2. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
3. Next to your Experience Cloud portal, click **Builder**.
4. Click **Action Launcher**.
5. Select the deployment you created earlier.
6. Preview and publish your changes.

#### See Also

- [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&type=5&language=en_US)
- [Work with the FSC Portal Home Page](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_portal_customize_home_page.htm)
- [Edit Pages and Components in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_edit_pages.htm&type=5&language=en_US)
- [How do external Experience Cloud site members get login information?](https://help.salesforce.com/s/articleView?id=platform.faq_communities_external_member_login_info.htm&type=5&language=en_US)
- [Streamline Updating Client Addresses Using Service Process Studio](https://help.salesforce.com/s/articleView?id=ind.fsc_service_processes_address_update.htm&type=5&language=en_US)
- [Set Up Address Update Service Process on Financial Services Client Portal](https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_address_update_service_process_on_financial_services_client_portal.htm&type=5&language=en_US)
- [Reverse Fees on Client Accounts Using Service Process Studio](https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_reverse_client_fees.htm&type=5&language=en_US)
- [Set Up Fee Reversal Service Process on Financial Services Client Portal](https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_fee_reversal_service_process_on_financial_services_client_portal.htm&type=5&language=en_US)
- [Create an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.create_an_action_launcher_deployment.htm&type=5&language=en_US)
- [Create an OmniStudio Permission Set for Standard Experience Users](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_permission_set_for_standard_experience_users_7203.htm&type=5&language=en_US)
- [Assign the OmniStudio Permission Set or Group to Standard Experience Site Users](https://help.salesforce.com/s/articleView?id=xcloud.os_assign_the_omnistudio_permission_set_or_group_to_standardexperience_users_7452.htm&type=5&language=en_US)
- [Create an OmniStudio Profile for Standard Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_profile_for_standard_experience_users_7332.htm&type=5&language=en_US)