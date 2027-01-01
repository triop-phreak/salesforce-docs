---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc04d9f8cc0be4eb2b98aab10e9831fca75c769c9d1d840fd3ef359f6ff73c22
title: Build an Experience Cloud Site for Utilization Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utlization_management_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9acd2b9c0a3cc70e8593f51227b22f7a8c12563fb234f071c3b152a6dc526927
description: Set up an Experience Cloud site to enable your site users to create and submit authorization requests using configurable Omnistudio processes.
products:
  - Health
release: "264"
---
# Build an Experience Cloud Site for Utilization Management

Set up an Experience Cloud site to enable your site users to create and submit authorization requests using configurable Omnistudio processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and
                Health Cloud for Experience Cloud Sites</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131342e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131342e66 ">To set up an Experience Cloud site for Utilization Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131342e66 ">Health Cloud for Community add-on license AND Customer Community or Customer
              Community Plus add-on license </td>

          </tr>
        </tbody>
      </table>

1. From Setup, under Digital Experiences, click **All Sites**.
2. Click **New**, select a template, and follow the steps to create and publish the site with the default settings.
3. From Workspaces, select **Administration**.
4. Select **Members** and add the profiles who need access to the site.
5. Back on the Digital Experiences page, click **Builder** next to your site.
6. In the Builder, create a standard page for managing authorization requests, add it as a menu item, and make the page publicly available.
7. Place an OmniScript component onto the page and set the properties. To add the Authorization Intake OmniScript, select these properties:
    
    - For OmniScript Type, select **HealthCloudUM**
    - For OmniScript SubType, select **AuthorizationRequest**
8. Add a menu item for each required object such as Case and Care Request to enable your users to easily access the records.
9. Publish your site.
10. From Workspaces, select **Administration**.
11. Select **Settings** and activate the site.

#### See Also

- [_Salesforce Help_: Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US)