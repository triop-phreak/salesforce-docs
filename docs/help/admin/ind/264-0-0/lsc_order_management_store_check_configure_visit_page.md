---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7ed2aa9b74fd60eea9568a4ab2f7863e105b7da69f6fe44b1b94b8f497797ab
title: Configure the Visit Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_configure_visit_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure_visit_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11b05c11ff35c601a03efcc4de5a4b9515b6124ec75a2e7c015eb514caa74efb
description: Add the Store Check Lightning component to a custom tab on the Visit record page so field reps can complete store check assessments during their visits. This requires a dedicated record type and a Lightning page for the Visit object, configured to work together.
products:
  - Life Sciences
release: "264"
---
# Configure the Visit Page

Add the Store Check Lightning component to a custom tab on the Visit record page so field reps can complete store check assessments during their visits. This requires a dedicated record type and a Lightning page for the Visit object, configured to work together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95824e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95824e66 ">To configure visit page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95824e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. To help field reps differentiate between store visits and other visits, create a record type for Store Check in the Visit object. See [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US).
2. Create a Lightning record page for the Visit object, and add a Store Check tab to the Lightning Visit page.
    1. From the App Launcher, find and select **Visits**.
    2. Open a visit record.
    3. From the Settings menu, click **Edit Page**.
    4. Click the Tabs component on the canvas.
    5. Click **Add Tab** in the properties section.
    6. Select **Custom**, enter a name, and then click **Done**.
    7. Drag **Store Check** on the new custom tab.
    8. Save your changes.
    9. To make your customized record page available to Lightning Experience and mobile users, activate it and link it to the Store Check record type.
3. To make your customized record page available to Lightning Experience and mobile users, activate it and link it to the StoreCheck record type.
4. Configure the field rep experience for the store check workflow. See [Visit Record Type Routing](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_visit_record_type_routing.htm&language=en_US&type=5).