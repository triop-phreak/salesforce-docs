---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b228ddf01b87ed3b73659b694504eec36b357d5d0602cb42e74bbdda162c1796
title: Plot Layers Automatically When Reps Start a Session
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_plot_on_load.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_plot_on_load.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 636765d05e01fc1744573ad6462473c89961981b01f7cbd78fd5afe7541ec0e3
description: Show the layers that managers and operations want to appear when reps start their sessions in Salesforce Maps. That way, your reps can jump right into their work without searching for critical details. For example, set marker and ArcGIS layers that give reps more context for sales and service work in their respective areas.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Plot Layers Automatically When Reps Start a Session

Show the layers that managers and operations want to appear when reps start their sessions in Salesforce Maps. That way, your reps can jump right into their work without searching for critical details. For example, set marker and ArcGIS layers that give reps more context for sales and service work in their respective areas.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10684e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10684e60 ">To customize settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10684e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_important.png)

Important You can’t plot Data layers on load.

## Plot an Individual Layer

1. On the Recent or Saved tab, go to the marker layer that you want to plot when Salesforce Maps opens.
    
    Layers listed under the On The Map tab don’t have the same menu options.
2. Click the three dots menu next to the marker layer and select **Toggle Plot on Load**.

## Plot a Group of Layers

Alternatively, plot a group of layers that are assigned to the same permission group.

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Find the Salesforce Maps package and click **Configure**.
3. From the left menu, select **Permission Groups**.
4. Select a permission group.
5. Edit the permission group, scroll to the Layers section and search **Plot on Load Layers** for the layers that you want to plot.
    
    ![Salesforce Maps Settings, showing the option to edit Plot on Load Layers for a permission group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/setup_plot_on_load.png)
6. Save your changes.

Layer icons change to indicate that they plot on load. The Recent tab lists other layers that currently plot on load.