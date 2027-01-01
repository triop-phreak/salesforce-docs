---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2392ded3b57323c7230a65fde9ab3ce3732bd6f3e9e68186a17332424957e63f
title: Configure Path Settings for Sales Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_associate_a_path_object_to_salesagreements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_associate_a_path_object_to_salesagreements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05492f887effc563442fdd8f1ed01d2069f4a35bffd46d957bd042d62e7396b1
description: Help users visualize the status of a sales agreement, so they can plan accordingly.
products:
  - Manufacturing
release: "264"
---
# Configure Path Settings for Sales Agreements

Help users visualize the status of a sales agreement, so they can plan accordingly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62894e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62894e69 ">To configure Path Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62894e69 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Path Settings, and then select **Path Settings**.
2. Click **Enable**.
3. Click **New Path**.
4. Add the following details:
    1. Add a path name.
    2. The API Reference name is autopopulated. Keep it as is.
    3. For Object, select **Sales Agreement**.
    4. For Record Type, Master is autopopulated. Keep it as is.
    5. For Picklist, use a dedicated variable created specifically for the Path object.
    6. Click **Next**, **Next**, and then activate your path.
    7. Click **Finish**.
5. Add the Path to the Sales Agreement record page
    1. From the App Launcher, find and select Sales Agreements.
    2. Select a record and edit the record page.
    3. Select the standard Path component and drag it to an editable part of the page.
        
        In the properties pane, the path you created is auto-selected.
    4. Save your changes, and click **Activate**.
    5. Select **Assign as Org Default**.
    6. In form factor, select **Desktop**.
    7. Click **Next** and then click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note When configuring the path, don't select Status or Status Code as the path field. Use a dedicated variable created specifically for the Path object.