---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f284e18b7edf8dd0f5d26c90a7a09d5c5a90f36e4c6c3e24a7129dd93a5a09f2
title: Manage Version History for Semantic Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_manage_version_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_manage_version_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: daa4d4a3a095b601c855a38e35b0b868f2a4968be088622d28a24edad58433c2
description: Open version history to review a version, edit its name and description, restore it, create a model from it, or delete it.
products:
  - Data 360
release: "264"
---
# Manage Version History for Semantic Models

Open version history to review a version, edit its name and description, restore it, create a model from it, or delete it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Tableau Next editions. See <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;type=5&amp;language=en_US" target="_blank">supported editions</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Tableau Next Licenses: Tableau Next Creator and Tableau Next Consumer. Users with a Tableau Next Creator license can create versions. Users with a Tableau Next Consumer license can view versions. For more information, see <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&amp;type=5&amp;language=en_US" target="_blank">Tableau Next Permission Sets and Licenses</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d10470e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10470e80 ">Manage version history</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10470e80 ">
              <p>Permission set:</p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Semantic Models object</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Save the semantic model at least once. Version history becomes available after that first save.

For how versions relate to dashboards, other orgs, and extended models, see [Version History in Semantic Data Models](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_version_history.htm&release=264.0.0&type=5 "Each save stores a version of a semantic model. Dashboards, visualizations, agents, and Q&A use the version marked Last Saved.").

View Version History

1. Open the semantic model.
2. Next to **Save**, in the dropdown menu and select **Version History**.
    
    ![Version history in the dropdown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_version_history_dropdown.png)
    
    The Version History panel lists the saved versions. **Last Saved** marks the version most recently saved in Semantic Model Builder. The production version can differ from that version when someone changes the model outside the builder, such as through Model Context Protocol (Model Context Protocol), Q&A Calibration, or another external flow.
3. Review the list. Each version shows its number, name, description, date and time, and the person who saved it.
    
    ![Version history review changes panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_version_history_changes_history_panel.png)
4. Select a version to review it on the canvas.
    
    A historical version opens in a view-only state. The **Last Saved** marker stays on the current version.
    
    To return to the current version, select the back arrow next to **View Version History**.

Edit Name and Description

In the Version History panel, open the actions menu for a version.

![Actions in version history panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_version_history_actions.png)

1. From the actions menu, select **Edit Name & Description**.
2. Update the name, the description, or both.
3. Save your changes.
    
    The name and description appear on that version in the Version History panel. Use them to record what changed.

Restore a Version

1. From the actions menu, select **Restore this version**.
2. In the confirmation window, review the version name.
3. Select **Restore**.
    
    Restoring copies that version and makes the copy the current version. Dashboards and visualizations that use this semantic model start using the restored copy. To copy the version into a separate semantic model and leave this model unchanged, select **Create Semantic Model** instead of **Restore**.
    
    The copy is marked **Last Saved**. The version you restored from remains in the history. The copy opens on the canvas. Edit it, and then save to store those edits as another version.
    
    After you restore, open the dashboards and visualizations that use the semantic model, and confirm that they still show the expected fields.

Create a Semantic Model from a Version

1. From the actions menu, select **Create Semantic Model**.
2. In the confirmation window, select **Create**.
    
    The model you create is independent and includes all definitions from the version you selected. Later changes to that model stay separate from the original model. That model starts its own version history.

Delete a Version

1. From the actions menu on a historical version, select **Delete**.
2. Confirm the deletion.
    
    Delete is available on historical versions. The version marked **Last Saved** remains until you save or restore a different version. Deletion is permanent.