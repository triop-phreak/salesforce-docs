---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6df47a39f573bcf255f9ba1f31782ea7ab094f1ac6eba1b7ccf465379f6016a1
title: Uninstall an App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_app_uninstall.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_app_uninstall.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa950fc36868a1b812794860e0a0ccce3ba0bb4dfed55de8e1ae824c8c0837fd
description: If for some reason you no longer need an app and you want to remove it, you can use the uninstall option.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Uninstall an App

If for some reason you no longer need an app and you want to remove it, you can use the uninstall option.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16426e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16426e38 ">To uninstall an app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16426e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

When uninstalling you must decide what to do with the app’s underlying entities. You can either keep them or delete them. Before you decide, keep this in mind.

- If you chose to delete underlying entities, if any of the underlying entities are in use, they aren’t deleted.
- If you decide to keep underlying entities they remain in the system, but they aren’t connected to any app.
- All underlying entities created by apps contain the app name and version in the entity name.

1. Access the Marketplace main page from the **Marketplace** tab in Marketing Cloud Intelligence.
2. Click **Go to Installed Solutions**.
3. Select the tile of the app you’re uninstalling.
4. Click the options button and then select **Uninstall**.
    
    ![uninstall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_uninstall.png)
5. Select if you want to delete or keep the underlying entities.
6. Click **Uninstall**.