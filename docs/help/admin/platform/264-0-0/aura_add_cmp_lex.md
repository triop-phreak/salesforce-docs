---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24674acbffb9a83a3eae0a92f8e0fae81662e08c78c9a81c963446afdf8d10e3
title: Add Lightning Components as Custom Tabs in a Lightning App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/aura_add_cmp_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.aura_add_cmp_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25ce54bf6f43a4d27ff3eea23e4466a42f0fc4c01ce18ccd606a240f7c738db8
description: Make your Lightning components available for Lightning Experience and Salesforce mobile app users by displaying them in a custom tab in a Lightning app.
products:
  - Salesforce Platform
release: "264"
---
# Add Lightning Components as Custom Tabs in a Lightning App

Make your Lightning components available for Lightning Experience and Salesforce mobile app users by displaying them in a custom tab in a Lightning app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available for use in: <span id="aura_add_cmp_lex__aura_editions_text"><a name="aura_add_cmp_lex__aura_editions_text"><!-- --></a><strong>Contact Manager</strong>,
                  <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
                  <strong>Unlimited</strong>, and <strong>Developer</strong>
                  Editions</span></p>
              <p style="margin-bottom:0;">Create
                Lightning components using the UI in <span id="aura_add_cmp_lex__editions_create_components"><a name="aura_add_cmp_lex__editions_create_components"><!-- --></a><strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>
                  Editions, or a sandbox</span>.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18853e99">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18853e99 ">To create Lightning Component Tabs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18853e99 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To configure an Aura component to be used as a custom tab, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_lex_s1_config_tab.htm).

To configure a Lightning web component to be used as a custom tab, see the [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.use_config_custom_tab).

Follow these steps to include your component in Lightning Experience and make it available to users in your organization.

1. Create a custom tab for this component.
    1. From Setup, enter Tabs in the Quick Find box, then select **Tabs**.
    2. Click **New** in the Lightning Component Tabs related list.
    3. Select the Lightning component that you want to make available to users.
    4. Enter a label to display on the tab.
    5. Select the tab style and click **Next**.
    6. When prompted to add the tab to profiles, accept the default and click **Save**.
2. Add your Lightning components to the App Launcher.
    1. From Setup, enter Apps in the Quick Find box, then select **App Manager** | **New Lightning App**.
    2. Follow the steps in the wizard. On the Navigation Items page, select your Lightning tab from the Available Items list and move it to the Selected Items list.
    3. Finish the steps in the wizard, and click **Save & Finish**.
3. To check your output, navigate to the App Launcher in Lightning Experience or the Salesforce mobile app. Click the custom app to see the components that you added.

#### See Also

- [Create Custom Apps for Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.apps_classic_create.htm&type=5&language=en_US)