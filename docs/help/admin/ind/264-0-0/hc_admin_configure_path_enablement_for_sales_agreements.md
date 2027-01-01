---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c111ddcf676406aa22644f98faf81c8c4d37ed1bca7544447a38de4c8ae4319
title: Configure Path Settings for Sales Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_configure_path_enablement_for_sales_agreements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_configure_path_enablement_for_sales_agreements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbae268c4da10976259acb8c59a41c5e08ceef59354e6b608b30e28091ef6bf3
description: Help Intelligent Sales users visualize the status of a sales agreement, so they can plan accordingly.
products:
  - Life Sciences
release: "264"
---
# Configure Path Settings for Sales Agreements

Help Intelligent Sales users visualize the status of a sales agreement, so they can plan accordingly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247193e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247193e66 ">To configure the component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247193e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Path Settings, and then select **Path Settings**.
2. Click **New Path**.
3. Add the following details:
    1. Add a path name. The API Reference name is autopopulated. Keep it as is.
    2. For Object, select **Sales Agreement**.
    3. For Record Type, Master is autopopulated. Keep it as is.
    4. For Picklist, select **Status**.
    5. Click **Next**, **Next**, and then activate your path.
    6. Click **Finish**.
4. Add the Path to the Sales Agreement record page.
    1. From the App Launcher, find and select Sales Agreements.
    2. Select a record and edit the record page.
    3. Select the standard Path component and drag it to an editable part of the page.
        
        In the properties pane, the path you created is auto-selected.
    4. Select **Save**, and then click **Activate**.
    5. Select **Assign as Org Default**.
    6. In form factor, select **Desktop and Phone**.
    7. Click **Next** and then click **Save**.