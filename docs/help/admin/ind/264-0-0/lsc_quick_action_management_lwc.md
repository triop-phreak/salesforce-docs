---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: feebc9f42c1f5f23e540d880f2bcf5272ef42ff5da94c2692bbbcc423efd717c
title: Create a Lightning Web Component Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 847475be9a11807ffaa5b49f24bc5c39bf735f2afd9c3dd9ba058ceeb4c54c53
description: Configure a Custom Action that opens a Lightning Web Component in the Life Sciences Cloud mobile app for access to custom functionality from a record page.
products:
  - Life Sciences
release: "264"
---
# Create a Lightning Web Component Action

Configure a Custom Action that opens a Lightning Web Component in the Life Sciences Cloud mobile app for access to custom functionality from a record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171283e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171283e66 ">To create Lightning Web Component (LWC) actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171283e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. Create a helloWorld Lightning Web Component by using Salesforce DX.
    1. Open the Command Palette: Cmd+Shift+P (macOS) or Ctrl+Shift+P (Windows).
    2. Type SFDX and select **SFDX: Create Project**.
    3. Press Enter to accept the standard option.
    4. Enter HelloWorldLightningWebComponent as the project name and press Enter.
    5. Select a folder to store the project and click **Create Project**.
    6. Open the Command Palette again, type SFDX, and select **SFDX: Create Lightning Web Component**.
    7. Enter helloWorld as the component name and accept the default path.
    8. Right-click the **default** folder under **force-app/main** and select **SFDX: Deploy This Source to Org**.

Create a quick action on an object by using the helloWorld component.

1. From Setup, open **Object Manager**, select your object, click **Buttons, Links, and Actions**, and click **New Action**.
2. Set the **Action Type** to **Lightning Web Component**, select **helloWorld** as the component, enter a label and name, and save.
3. After creating the Custom Action in the Admin Console, enter the quick action name of the Lightning Web Component in the **Quick Action** field.

Tapping the action on the record page takes you to the corresponding Lightning Web Component.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note An LWC in the Salesforce mobile app doesn't go to the record detail after record creation. Because the server creates records directly, the app requires a round-trip sync before the record appears.

#### See Also

- [Add a Custom Action to a Page Layout](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_add_to_page_layout.htm&release=264.0.0&type=5 "Add a Custom Action to a page layout to display it on a record page.")