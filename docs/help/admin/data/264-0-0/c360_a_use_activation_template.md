---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f741c97893b25d83a5346817b0373951b4c51a74988003a3c338a19eb434e98f
title: Use an Activation Template When Creating an Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_use_activation_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_use_activation_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb4471520b0f75c0a814c49092b4fc9e6e079bb7ea3b6138c9cfe749e6ad79c5
description: Use an activation template when creating an activation to automatically fill in settings like contact points, source priority, filters, and enrichment data. You can then review and adjust these settings before saving your activation.
products:
  - Data 360
release: "264"
---
# Use an Activation Template When Creating an Activation

Use an activation template when creating an activation to automatically fill in settings like contact points, source priority, filters, and enrichment data. You can then review and adjust these settings before saving your activation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d168856e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168856e69 ">To use an activation template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168856e69 ">
              <p>Any one of these permission sets:</p><a name="c360_a_use_activation_template__ul_perm_use_templ_q3c"><!-- --></a>
              <ul id="c360_a_use_activation_template__ul_perm_use_templ_q3c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you use a template during activation creation, at least one activation template must exist that matches the target platform and DMO for your activation.

When you create a new activation, select an existing activation template to use as a starting point. The template prefills the activation's configuration with the stored contact point selection, source priority, filters, and enrichment settings. You can then review, adjust, and save the activation. The template acts as a one-time blueprint. After you save the activation, changes to the template don't affect the activation.

1. In Data 360, go to **Activations** and click **New**.
2. Select **Segment** or **data model object (DMO)**and click **Continue**.
3. In the New Activation dialog, complete these fields.
    
    - **Data Space**: Select the data space for this activation.
    - **Segment or DMO**: Select the entity to activate.
    - **Activation Target**: Select the destination platform.
    - **Activation Membership**: Select the entity to use as the basis for activation.
    - (Optional) **Activation Template**: Search for and select a template.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
        
        Note Only templates with the same DMO and activation platform appear in the list.
4. Click **Continue**.
5. Review the activation configuration prefilled from the template and adjust any settings as needed, including contact points, source priority, and enrichment attributes.
6. Add a name and an optional description.
7. Click **Save**.

The activation is created with the configuration from the selected template. After saving, the activation operates independently. Future changes to the template don't affect this activation.