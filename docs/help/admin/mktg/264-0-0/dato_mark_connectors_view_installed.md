---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6e2ba23fe0935d14f72d7827aa4b0738d40679d7e21db1d7c6ff7dfc9aa5f78
title: View Installed Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_connectors_view_installed.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_connectors_view_installed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46ba091c3ab56fc99872741a80bfe2789fdaebd20fccadc2f00c8dec26ca70a1
description: All installed connectors appear in the Installed Solutions page. From here, you can view information about the connector, uninstall, and report an issue.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# View Installed Connectors

All installed connectors appear in the Installed Solutions page. From here, you can view information about the connector, uninstall, and report an issue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34997e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34997e38 ">To view installed connectors:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34997e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

When uninstalling, you can choose whether to delete all of the connector’s related entities or keep them. If you decide to keep the related entities, the following happens:

- The connector doesn’t appear in the Connect & Mix tab anymore.
- All data streams, templates, and authentications remain as they were.
- The data streams are disabled automatically.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_important.png)

Important If a connector was installed by an app, you can uninstall it by uninstalling the app.

When reporting an issue about a connector, an email is sent to the developer of the connector. Partners handle issues with partner developed connectors, and Intelligence developers handle issues with Intelligence developed connectors.

1. Access the Marketplace main page from the **Marketplace** tab in Intelligence.
2. Click **Installed Solutions**.
3. Select the **Connectors** tab.
4. View information about each connector including:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Connector name</td></tr><tr class=""><td class="slds-cell-wrap">Developer</td></tr><tr class=""><td class="slds-cell-wrap">Number of data streams using this connector</td></tr><tr class=""><td class="slds-cell-wrap">Date it was installed</td></tr><tr class=""><td class="slds-cell-wrap">Who installed the connector</td></tr></tbody></table>
5. To uninstall the connector, click **Options** and then select **Uninstall**.
6. To report an issue about a connector, select **Contact Support**.
    
    Depending on the connector developer, either you’re redirected to open a ticket or your email provider appears with an email for you to fill out.