---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b9e495fb541a77930c2722af1387488fe806e891b34f013c1f05829a1f2cec3
title: Assign a Lightning Record Page Override for the View Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/assign_lightning_record_page_override.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.assign_lightning_record_page_override.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cc28b23a48946aa5f9a8a9a1ea88642eda7b3393ee173dec24250b719a118d4
description: When you create an override for the View action for Lightning Experience, you can use either a Lightning record page or a Lightning component. To use a Lightning record page as an override, you must activate the page in the Lightning App Builder and choose the type of override you want.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Assign a Lightning Record Page Override for the View Action

When you create an override for the View action for Lightning Experience, you can use either a Lightning record page or a Lightning component. To use a Lightning record page as an override, you must activate the page in the Lightning App Builder and choose the type of override you want.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p>Visualforce
                overrides also available in: <strong>Contact Manager</strong>,
                <strong>Group</strong>, and <strong>Professional</strong> Editions
              </p>
              <p style="margin-bottom:0;">Record
                types available in: <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224047e100">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224047e100 ">To override standard buttons:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224047e100 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Lightning App in the Quick Find box, and select **Lightning App Builder**.
2. Click **Edit** next to the Lightning page that you want to use as an override.
3. In the Lightning App Builder, click **Activation**.
    
    You have a few options for activating a Lightning record page as an override.
    
    - Make the page the org default for the object.
        
        After you activate the Lightning page as the org default, the page is selected as the Lightning Experience override for the View action in the Override Properties panel.
    - Make the page the default object record page for specific Lightning apps.
        
        If you activate the Lightning record page for specific Lightning apps only, the page takes precedence over the Lightning Experience Override setting for the View action on the object in those apps.
    - Assign the page to a combination of Lightning apps, record types, and profiles.
4. To remove the Lightning page as an override, return to the Activation page in the Lightning App Builder, select the type of override you want to remove, and walk through the activation wizard.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example In this Override Properties panel, the Lightning page Account\_Lightning\_Page\_Test is the specified Lightning Experience override for the View action.

![Override Properties panel with Lightning page override for Lightning Experience](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/218_links_lightning_page_override.png)

#### See Also

- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=lightning_app_builder_customize_lex_pages.htm&language=en_US)