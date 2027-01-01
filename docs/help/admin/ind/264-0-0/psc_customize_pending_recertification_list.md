---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf44a479bf69d7cb9884982826eea0391d9de0935be1ee7705547047c5538fd
title: Customize the Pending Recertification List for Constituents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_customize_pending_recertification_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_customize_pending_recertification_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97c085fb50ee955cb96a96cbbe99ab03825b25a3dae8cb1c5f7480ec5cca8232
description: On your Benefits page, customize the Record List component in the Pending Recertification tab. Pin the list view that constituents need and disable list properties and actions that aren’t useful to them.
products:
  - Public Sector
release: "264"
---
# Customize the Pending Recertification List for Constituents

On your Benefits page, customize the Record List component in the Pending Recertification tab. Pin the list view that constituents need and disable list properties and actions that aren’t useful to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90867e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90867e63 ">To customize and publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90867e63 ">Be a member of the site AND Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **Builder** for your benefit assistance Experience Cloud site.
3. From the Pages menu, click **Pending Recertification**, and then select the Record List component in the tab.
4. In the property editor, configure these properties for the Record List component.
    1. For Filter Name, select **Pending Recertification**.
    2. To prevent site users from changing the list view, deselect **Allow list pinning**.
    3. To prevent site users from editing benefit assignment records, deselect **Allow inline edit**.
    4. To hide list view controls, under Header Properties, deselect **Show list actions**.
    5. To hide charts and filters, under Header Properties, deselect **Show charts button** and **Show filter button**.
    6. To show record information in the table format, under Header Properties, for Show display options, select **Table Only**.
5. Preview your changes and publish them when you’re ready.