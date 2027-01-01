---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 163fbac844dd257f75f27ccbfebbce182730c51f86da9475c853edac88a4b7e0
title: Lightning App Builder Limits and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_app_builder_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caca3a7d94b62e544e0f5d4e1e74b00962b0f7a22b71efdbd4856e657cfbc6fb
description: Keep these limits and limitations in mind when working with Lightning pages and Lightning apps in the Lightning App Builder.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Lightning App Builder Limits and Limitations

Keep these limits and limitations in mind when working with Lightning pages and Lightning apps in the Lightning App Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lightning App Builder available in: both Salesforce Classic and Lightning
            Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lightning Home and utility bar pages available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lightning app and record pages available in: both the Salesforce mobile app and
            Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Email application pane pages available in: both Salesforce Classic and
            Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- In Salesforce Classic, the Default On and Default Off options for Lightning page tabs don’t work the same way as for other custom tabs. The Lightning page menu item appears for the selected profiles in Salesforce for Android, Salesforce for iOS, and Salesforce mobile web whether you choose Default On or Default Off. To hide the Lightning page for the selected profiles, select the **Tab Hidden** option.
- You can place up to 100 tabs in a Tabs component.
- A Lightning page region can contain up to 100 components.
- The columns inside a Field Section are considered components. A Field Section component with two columns counts as three components when determining the total components on a page.
- Each tab in a Tabs component and each section inside an Accordion component counts against the limit for total components on a page. For example, a Tabs component containing three tabs counts as four components.
- Lightning component global actions aren’t supported for app pages.
- Page overrides by profile aren’t supported in packaging. They’re supported in change sets, but must be added manually.
- Dropdown menus in the Lightning App Builder can display up to 200 items. Enter a few characters, and all available matches are displayed as you type.
- Although you can add the Potential Duplicates component to person account pages, the component doesn’t display duplicate person accounts.
- Custom tab labels in the Tabs component—including those labels installed from packages—aren’t translated. For example, if you create a custom Goals tab in English, then view the page as a user whose language is set to French, the tab still displays as Goals. However, you can use the `{!$Label.customLabelName}` expression in a component label or attribute to represent a custom label that you create in Setup by using the custom label feature. For more information, see “[Build Localized Component Labels and Attribute Values on Lightning Pages with Custom Labels](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_use_expressions_for_labels.htm&release=264.0.0&type=5 "When you specify labels or attributes in the Lightning App Builder such as for components, field section headers, or custom tabs, you can use the {!$Label.customLabelName} expression to help define the label or attribute’s value.").”
- Right-to-left (RTL) language layout isn't supported in the Lightning App Builder.

#### See Also

- [Lightning App Builder Considerations](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with Lightning pages and Lightning apps in the Lightning App Builder.")