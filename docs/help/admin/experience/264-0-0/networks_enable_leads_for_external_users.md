---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42d2ad1de8760c2340938e470471bf1c7f4d660bd7859c6506c3ac03dac75ce0
title: Enable Leads for Visualforce Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_enable_leads_for_external_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_enable_leads_for_external_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73cc9764df093661e894c374ad0be7223e2e3a14286a2c9f3181e9e9134bd6ce
description: If you are using the Salesforce Tabs + Visualforce template, enable leads for partner users in your Experience Cloud site so that they can access and create leads in your sites.
products:
  - Experiences
release: "264"
---
# Enable Leads for Visualforce Sites

If you are using the Salesforce Tabs + Visualforce template, enable leads for partner users in your Experience Cloud site so that they can access and create leads in your sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70030e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70030e36 ">To enable leads for partner users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70030e36 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

When you enable leads for partner users in your site, you can assign leads to those members. Also, partner users can edit leads, create leads, import leads, and mass update leads in a list view.

1. Open Experience Workspaces.
2. Click **Administration** | **Tabs**, and add the **Leads** tab to the list of available tabs in your site.
3. In Setup, set tab visibility and object permissions. You can either set them on the profile or using a permission set. If you plan to apply these permissions selectively, we recommend using a permission set .
    1. If using a permission set, use the following settings for leads:
        
        - In the Tab Settings, select Available and Visible.
        - In the Object Settings, select Read, Create, and Edit.
    2. If using a profile, such as the Partner User profile, set the leads tab setting to Default On and enable the Read, Create, and Edit object permissions for leads.
4. Optionally, you can assign extra permissions that enable advanced features for your partners. If you plan to apply these permissions to only some of your partner users, we recommend creating separate permissions sets.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Partner users with legacy portal licenses can use these advanced features in sites, but not in portals.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:67.74193548387098%">
              <col style="width:32.25806451612903%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70030e143">Feature</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70030e146">Partner User Permission Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d70030e143 ">
                  <p>To import leads using the <strong class="uicontrol">Import Leads</strong> link on the Leads tab
                    in your site.</p>
                  <p style="margin-bottom:0;">If your partner user is importing leads, it might also make sense to allow
                    them to import accounts and contacts using the <strong class="uicontrol">Import My Organization’s
                      Accounts &amp; Contacts</strong> link on the Accounts and Contacts tabs in your
                    site.</p>
                </td>

                <td data-label="Partner User Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70030e146 ">
                  <p>“Import Leads”</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Optionally, “Import Personal Contacts”</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d70030e143 ">To change the status of multiple leads via the <strong class="uicontrol">Change Status</strong>
                  button.</td>

                <td data-label="Partner User Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70030e146 ">“Manage Leads”</td>

              </tr>
              <tr class="">
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d70030e143 ">To change the owner of multiple leads via the <strong class="uicontrol">Change Owner</strong>
                  button.</td>

                <td data-label="Partner User Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70030e146 ">“Transfer Leads”</td>

              </tr>
            </tbody>
          </table>