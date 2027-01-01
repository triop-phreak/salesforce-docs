---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccddd76853c2a372e5ab54a4528b5a26bdcfc3c55f31012731019f89aaea4a09
title: Create Apps in Salesforce Classic with App Quick Start
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/apps_classic_quick_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.apps_classic_quick_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d4b3e28920fd43d6c40fb737115b672a42358a815f37f6fcf76a6e1d3fea97e
description: App quick start is a fast way to create a basic Classic app in just one step.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Apps in Salesforce Classic with App Quick Start

App quick start is a fast way to create a basic Classic app in just one step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95322e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95322e82 ">To create apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95322e82 ">
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Apps in the Quick Find box, then select **Apps**, and click **Quick Start**. Alternatively, from the Lightning Platform Home page, click **Add App** under **Getting Started**, or **App Quick Start** under **Quick Links**.
2. Enter the information needed for your app.
    
     
    | Field Name | Description |
    | --- | --- |
    | App Label | The app's name that appears in the Lightning Platform app menu. The label can have a maximum of 40 characters, including spaces. |
    | Plural Label | The plural name of the object. This name appears on the tab. |
    | Singular Label | A name used to refer to the object in any user interface pages. |
    | Gender | If it's appropriate for your org’s default language, specify the gender of the label. This field appears if the org-wide default language expects gender. |
    | Starts with a vowel sound | If it's appropriate for your org’s default language, enable this option if your label should be preceded by “an” instead of “a”. |
3. Click **Create**.
4. On the **You’re All Set!** page, click **here** to add new fields to your app.
5. To see your app as it will appear to users, click **Go To My App**.

The app quick start:

- Generates an app label and API name (a unique name that's used to refer to the object when using the Lightning Platform API).
- Generates an object label and API name.
- Generates a tab label, and associates the tab with the object.
- Enables feed tracking for the object. Feed tracking lets people follow records of that object type and see Chatter feed updates.
- Enables access to the app and tab in your user profile. Any users who have the Modify All Data permission can also access the object.
- Generates a permission set that grants access to the new custom object.
- Assigns the permission set to the user who creates the app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note If you’re in a custom app, only the tabs included in the app appear and include the Create button.

After you've created an app, you can extend it with more components, specify access settings, and add users to your org.

#### See Also

- [App Quick Start: Next Steps for Configuring Apps in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.apps_classic_next_steps.htm&release=264.0.0&type=5 "After you've created a basic working app with app quick start in Salesforce Classic, build out the app with more objects and fields, define its access settings, and add users to share your app with them.")
- [Salesforce App Considerations](https://help.salesforce.com/s/articleView?id=platform.apps_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with apps in either Lightning Experience or Salesforce Classic.")