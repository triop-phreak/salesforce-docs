---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7596929e92bfaeaa1cf3f6019a96b060be268a2ddd8b87f4a01eae6dea7abd33
title: Configure Guest User Access for Your Presentation Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_grant_site_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_grant_site_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24f26af97ae7374fc7def2f23952423ba57578309d72fbd33ce6b4d4b485f4e9
description: Assign required permission sets so that healthcare professionals (HCPs) can open email links and view presentations in your Experience Cloud site without logging in.
products:
  - Life Sciences
release: "264"
---
# Configure Guest User Access for Your Presentation Site

Assign required permission sets so that healthcare professionals (HCPs) can open email links and view presentations in your Experience Cloud site without logging in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178244e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178244e68 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178244e68 ">
              <p>Create and Set Up Experiences AND View Setup and Configuration AND be a member of the
                site</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Setup and Configuration AND be a member of the site AND have appropriate role-based
                site access</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178244e68 ">To assign Permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178244e68 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, search for and select **All Sites** under Digital Experiences.
2. Select **Builder** next to your Experience Cloud site for presentations.
3. In the Builder, select **Settings**.
4. From the General settings, select the guest user profile.
    
    The profile overview page opens in Setup.
5. Select **Assigned Users**.
6. Open the record for the Site Guest User that's associated with your Experience Cloud site.
    
    The Site Guest User represents all unauthenticated visitors who access your Experience Cloud site from email links.
7. Under Permission Set Assignments, select **Edit Assignments**.
8. Move the Access Presentation Player for Digital Experience permission set to the Enabled Permission Sets list.
9. Save your changes.
    
    Guest users can now open email links to view presentations in your Experience Cloud site.