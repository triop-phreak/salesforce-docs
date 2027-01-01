---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e4cd8f9d9192243452bfc1eab0a65903a8fd1438c1b2c4d9d790dcd896f135a
title: Add CRM Connections to Your Aura Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_managed_content_creating_content-crm.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_managed_content_creating_content-crm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5efc32208dcf91aca8178b5c3fe97782cf241b42bd06271f1d2f0f8d55bcc816
description: To share Salesforce CRM data on your Aura site, add CRM connections in Content Management.
products:
  - Experiences
release: "264"
---
# Add CRM Connections to Your Aura Site

To share Salesforce CRM data on your Aura site, add CRM connections in Content Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93930e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93930e79 ">To access an Experience Builder site’s Content Management workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93930e79 ">
              <ul>
                <li>Create and Set Up Experiences</li>

                <li>AND is a member of the site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93930e79 ">To customize an Experience Builder site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93930e79 ">
              <ul>
                <li>Create and Set Up Experiences OR assigned an experience admin, publisher, or
                  builder role in that site</li>

                <li>AND is a member of the site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

CRM objects must be explicitly approved to make their data available on your site. Objects retain their permissions when used on Experience Cloud Sites.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Only objects that support list views are available. Only fields in global list views can be used for display on your site.

1. In your site’s Experience Workspaces, navigate to Content Management.
2. Go to **Content**, and click **Salesforce CRM**.
3. Click **Add CRM Connections**.
4. Select objects to add to your site by clicking ![plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/Add_Step_button.png). If an object is already approved and connected to your site, you see a gray checkbox next to the object.
5. Save your changes.
6. To disable existing connections, select **Disable Connection** from the row menu.

To display CRM data on your Aura site, create a CRM collection in Content Management.

#### See Also

- [Create a Salesforce CRM Collection for Your Aura Site](https://help.salesforce.com/s/articleView?id=experience.community_managed_content_collections_creatingcrm.htm&release=264.0.0&type=5 "To display CRM object data on your site, create CRM collections. CRM collections are automatically updated based on the data in your Salesforce org. When you add a CRM collection to your Aura site, you can customize its layout and formatting.")