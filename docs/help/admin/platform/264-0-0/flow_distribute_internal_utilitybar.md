---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c450074198d168bec96f80ea62c10b5486747953a1d3505e0cb690aa96572d23
title: Add a Flow to a Utility Bar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_distribute_internal_utilitybar.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_utilitybar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbb29741ead19f19ff3d0915816538c9677d28b245cc943276986adec29f66d5
description: Want your flow to be accessible from any page in your app? Add it to the utility bar in your Lightning app. The utility bar gives your users quick access to commonly used tools.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add a Flow to a Utility Bar

Want your flow to be accessible from any page in your app? Add it to the utility bar in your Lightning app. The utility bar gives your users quick access to commonly used tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

- From Setup, in the Quick Find box, enter App, then select **App Manager**.
- Edit an existing Lightning App or click **New Lightning App**. You can also upgrade a custom Classic App to a Lightning app.
- Under App Settings, click **Utility Items**.
- Click **Add Utility Item**, then select **Flow**.
- Configure the utility item properties and the component properties.
    
    - Flow
    - Layout
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)
    
    Tip If a Section component has three or more columns, give the flow’s utility item enough space to display the flow’s columns. To do so, increase the value of the Panel Width property on the flow’s utility item.
- Save your changes.

To verify your changes, from the App Launcher find and open the app that you added the flow to.

#### See Also

- [Section Screen Output Component](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_section.htm&release=264.0.0&type=5 "Organize screen components and record fields to give your users a better experience.")