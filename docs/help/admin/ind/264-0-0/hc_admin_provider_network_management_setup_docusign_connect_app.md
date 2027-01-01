---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b377acfe319118fb007801f948ac3cee1f9e0663a36fceb442f06d1aca4ed812
title: Set up a Connected App for DocuSign Integration in Provider Network Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_setup_docusign_connect_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_setup_docusign_connect_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bf43b5e4fb70513400a1be1525c04f9b0d010ee84aa027d8015b9fecf1918bb
description: Configure a connected app for integrating DocuSign with Provider Network Management. The connected app enables DocuSign to communicate with Provider Network Management by using APIs and standard protocols.
products:
  - Health
release: "264"
---
# Set up a Connected App for DocuSign Integration in Provider Network Management

Configure a connected app for integrating DocuSign with Provider Network Management. The connected app enables DocuSign to communicate with Provider Network Management by using APIs and standard protocols.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and
                Health Cloud for Experience Cloud Sites</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69707e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69707e66 ">To set up a Connected App for DocuSign Integration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69707e66 ">
              <p style="margin-bottom:0;">Provider Network Management for Experience Cloud Sites</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

1. In Setup, find and select **Integration Definition**.
2. Click **New**.
3. In the Create an Integration Definition section, do these steps:
    1. Select **Apex Defined** as the type.
    2. Enter DocuSignDefinition as the name of the integration definition.
    3. Click **Next**.
4. In the Apex Class section, select **healthcloudext.DocuSignIntegrationService**.
5. Save your changes.
6. Create a connected app for DocuSign by using existing auth provider callback URL.
    
    See [Create a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create.htm&type=5&language=en_US)