---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cf8e4797c3afaa7167953eaf1a3acafb13b9d035ef8c744d60d3260bd3d6329
title: Assign a Default Data Graph to a Data Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_default_dg_to_ds.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_default_dg_to_ds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f21799e26610867166b715a2cb8deb5ac71eeb36dad968eff1d64a2c6a9704b
description: You can assign default profile data graphs to specific data spaces, providing selection guidance for Salesforce Personalization configurations. After the data graph is assigned, it is automatically populated as the default data graph whenever you select its associated data space in a Salesforce Personalization configuration.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Assign a Default Data Graph to a Data Space

You can assign default profile data graphs to specific data spaces, providing selection guidance for Salesforce Personalization configurations. After the data graph is assigned, it is automatically populated as the default data graph whenever you select its associated data space in a Salesforce Personalization configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12482e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12482e38 ">To assign default data graphs to data spaces:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12482e38 ">Personalization Admin</td>

          </tr>
        </tbody>
      </table>

When selecting a default data graph for a data space, keep these considerations in mind:

- Profile data graph assignments are on by default. However, you can turn them off at any time using the Data Graph Defaults toggle switch.
- Turning off data graph defaults using the toggle switch globally disables all default data graph assignments to all data spaces. You can’t disable only a single default assignment.
- After you assign a default profile data graph to a data space, you can edit or delete the assignment at any time.
- Editing the default profile data graph value doesn’t affect existing Salesforce Personalization configurations.

To assign a default profile data graph to a data space:

1. In the org containing your Personalization install, click **Setup** and select **Personalization Setup**.
2. Under Personalization Setup Options, click the **Data Graph Defaults** tab.
3. From the Data Space menu, select a data space that you want to assign a default profile data graph to.
4. From the Default Profile Data Graph menu, select a profile data graph that you want the selected data space to use when configuring Salesforce Personalization.
5. Save your work.

You can edit or delete the default data graph assignment at any time.

#### See Also

- [Create a Personalization Campaign](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_create.htm&release=264.0.0&type=5 "Configure a personalization campaign using a guided configuration process that steps you through creating, mapping, and deploying a personalized experience.")