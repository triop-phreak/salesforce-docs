---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1baf89728f3942a1c61721c59b739fc937b6d9c26b85dde1d21d52eba9a176c4
title: Create or Add an Asset in a Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_workspace_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b98420368fec56d6f627e90ffafa5d3b09a765b6ba9b8a116803606fa3ff9820
description: Assets can be created within a workspace, or you can add an existing asset to your workspace or from Data Data 360 if the administrator has made these assets visible.
products:
  - Tableau Next
release: "264"
---
# Create or Add an Asset in a Workspace

Assets can be created within a workspace, or you can add an existing asset to your workspace or from Data Data 360 if the administrator has made these assets visible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

1. Open the workspace where you want to create or add an asset.
2. Click **Add** then choose an action. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d21638e64-option" id="d21638e68">New Dashboard</th>

            <td style="vertical-align:top;" headers="d21638e64-desc d21638e68">Create a new dashboard.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d21638e64-option" id="d21638e77">New Visualization</th>

            <td style="vertical-align:top;" headers="d21638e64-desc d21638e77">Create a new visualization.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d21638e64-option" id="d21638e86">New Semantic Model</th>

            <td style="vertical-align:top;" headers="d21638e64-desc d21638e86">Create a new semantic model.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d21638e64-option" id="d21638e95">New Data</th>

            <td style="vertical-align:top;" headers="d21638e64-desc d21638e95">Create a new data asset.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d21638e64-option" id="d21638e104">Existing Asset</th>

            <td style="vertical-align:top;" headers="d21638e64-desc d21638e104">Depending on the type chosen, you can select an asset from another workspace, or from Data
              Cloud if your Data <span>Data 360</span> administrator has made the asset accessible.<a name="tua_workspace_asset__ul_bmm_pgk_m2c"><!-- --></a>
              <ul id="tua_workspace_asset__ul_bmm_pgk_m2c">
                <li>After you reuse an asset in your workspace, you can view it and use it to create other
                  analytical assets. </li>

                <li>When you add an existing asset, it keeps the connection to the source asset or workspace. If
                  the source asset is updated, the reused assets are also updated.</li>

                <li>You can’t make changes to a reused asset. You can only edit or delete the original asset from
                  its source workspace. </li>
              </ul>
            </td>

          </tr>
        </tbody></table>