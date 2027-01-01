---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1daf9fdee4ddb01bb3fdd459c4f8c426e65031ae37c9443ebf1608877fd9991d
title: Install the C360 Semantic Model for Service Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_insights_install_c360sdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_insights_install_c360sdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f99770254a6a8d9082ac729c04a2da4f72fa996870f461d663b3f2156531e54f
description: The C360 semantic data model (SDM) is a unified semantic model that serves as a central foundation to define and manage metrics derived from standard Salesforce objects. It defines the relationships between Service Insights objects.
products:
  - Service Cloud
release: "264"
---
# Install the C360 Semantic Model for Service Insights

The C360 semantic data model (SDM) is a unified semantic model that serves as a central foundation to define and manage metrics derived from standard Salesforce objects. It defines the relationships between Service Insights objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146468e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146468e62 ">To manage Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146468e62 ">Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146468e62 ">To manage Service Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146468e62 ">Tableau Included App Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146468e62 ">To use Service Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146468e62 ">
              <p>Tableau Next Limited Consumer</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Tableau Next Included App Business User</p>
            </td>

          </tr>
        </tbody>
      </table>

For more information about the C360 semantic model, see [The C360 Semantic Model](https://help.salesforce.com/s/articleView?id=data.c360_a_sl_c360sdm_intro.htm&language=en_US)

1. From the Setup menu, go to **Apps** > **Intelligent Apps** \> **C360 Semantic Model**.
2. From the C360 Semantic Model setup page, click **Install** and allow some time for the components to install.
3. To verify the install, go to **Data Cloud** > **Semantic Layer** and look for the C360 Semantic Model.