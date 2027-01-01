---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5146924b93a050fb231e77c847630e674c2dff68385c9140819dc44aca48348a
title: Add Policy Hub and Evidence Hub Tiles to the Employee Portal for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_portal_add_tiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_portal_add_tiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a5b24fe7c76b59f5c01719fc0cf19a6fdb688dc536efb0b7287727ace031383
description: As a site admin, add Policy Hub and Evidence Hub tiles to your Employee Services portal so that employees can acknowledge assigned policies and fulfill evidence requests without needing access to the IT Compliance app.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Add Policy Hub and Evidence Hub Tiles to the Employee Portal for IT Compliance

As a site admin, add Policy Hub and Evidence Hub tiles to your Employee Services portal so that employees can acknowledge assigned policies and fulfill evidence requests without needing access to the IT Compliance app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35516e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35516e74 ">To customize an Experience Builder site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35516e74 ">Create and Setup Experiences</td>

          </tr>
        </tbody>
      </table>

The Policy Hub and Compliance Evidence Hub pages aren't reachable from the portal unless you configure the portal to point to each one. We recommend adding tiles for each page to the portal home page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note The Compliance Evidence Hub page is available only in sites using the Agentforce Employee Center template. If your site uses the [Employee Portal](https://help.salesforce.com/s/articleView?id=service.es_employee_hub_set_up.htm&type=5&language=en_US) template, you can't add a tile for the Evidence Hub. Neither the Policy Hub nor the Compliance Evidence Hub page is available on the Agentic Center template.

1. From Setup, in the Quick Find box, enter Sites, and then select **All Sites** under Digital Experiences.
2. Next to your Employee Services portal site, click **Builder** to open the site in Experience Builder.
3. Click the **Components** icon to open the Components panel.
    
    For an overview of how the Pages menu, Components panel, and property editor work in Experience Builder, see [Edit Pages and Components in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_edit_pages.htm&type=5&language=en_US) in Salesforce Help.
4. Drag a **Tile Card** from the Components panel into an empty column in the tile row on the Home page.
    
    If the tile row has no empty column, first change the section's column layout from properties to add a column or delete an existing tile.
5. With the new Tile Card selected, configure its properties in the property editor.
    
    - Enter a **Title**. For example, you can enter Policy Hub or Evidence Hub. This label appears under the tile.
    - In **Icon Name**, add an icon for the tile.
    - In **Target URL**, enter /policy-hub-detail for the Policy Hub tile or /evidence-hub for the Compliance Evidence Hub tile.
6. To add a tile for the other page, repeat the steps starting from dragging a **Tile Card** into an empty column.
7. Click **Publish** to make the tiles visible to portal users.

After the tiles are published, employees with the IT Compliance Policy Acknowledger permission set can use the Policy Hub tile to [acknowledge assigned policies](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_policy_hub_portal.htm&release=264.0.0&type=5 "Employees can acknowledge assigned policies directly from the Employee Service portal, without needing access to the IT Compliance app. A policy appears in the Policy Hub when a compliance admin activates a policy communication campaign that lists the employee as a recipient."). Employees with the IT Compliance Submitter permission set can use the Evidence Hub tile to [fulfill evidence requests](https://help.salesforce.com/s/articleView?id=service.it_srvcs_evidence_hub_portal.htm&release=264.0.0&type=5 "Employees can fulfill evidence requests directly from the IT Service employee portal without needing access to the Evidence Hub app. Requests appear as assigned tasks, and employees upload evidence artifacts using a simplified, guided interface.").