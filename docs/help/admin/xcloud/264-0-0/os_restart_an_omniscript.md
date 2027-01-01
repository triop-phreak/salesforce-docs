---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e54e4809d6e3a58c66fc280bfd044eab37b2117dc0640f952cdd5a0f5ec6a9ab
title: Restart an Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_restart_an_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_restart_an_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 933d5ad9812e507c4e32e92fe0ba934a50e0cb70d27a74084bea28f794793a06
description: For the managed package runtime, navigate a user to a new instance of the same Omniscript using the Navigate Action. Enable a user to start over or repeat a process using the Restart Omniscript Page Reference Type. Place the Navigate Action in a Step to render it as a button or outside of a Step to run it automatically or conditionally.
products:
  - Omnistudio
release: "264"
---
# Restart an Omniscript (Managed Package)

For the managed package runtime, navigate a user to a new instance of the same Omniscript using the Navigate Action. Enable a user to start over or repeat a process using the Restart Omniscript Page Reference Type. Place the Navigate Action in a Step to render it as a button or outside of a Step to run it automatically or conditionally.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Time tracking and the Messaging Framework are not supported when Page Reference Type is set to Restart Omniscript.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60005e52">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60005e52 ">
              <p style="margin-bottom:0;"> Spring '21 or later.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Omniscript, add a **Navigate Action** to the canvas.
2. Beginning with Summer '21 , in your Navigate Action's properties, click **Page Reference Type** and select **Restart Omniscript**.
3. Prior to Summer '21 , take these steps:
    
    1. In your Navigate Action's properties, click **Edit Properties As JSON**.
    2. Locate the node `"targetType"`, and set "Restart Omniscript" as the value.
        
        ```
        "targetType": "Restart OmniScript"
        ```
4. (Optional) Add a condition to run, or display, the action conditionally. See [Use the Conditional View Property to Conditionally Display Elements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_conditionally_display_elements_using_the_conditional_view_property.htm&release=264.0.0&type=5 "For the managed package runtime, every step, block, or element supports at least one Conditional View. Conditional Views allow you to hide the element or the group of elements contained in a block or step based on certain conditions. Elements contain up to three conditional view options depending on the type of element. For example, an Action outside of a Step doesn’t have a Read-Only option since the action isn’t visible.").
5. Save your settings and test the functionality.