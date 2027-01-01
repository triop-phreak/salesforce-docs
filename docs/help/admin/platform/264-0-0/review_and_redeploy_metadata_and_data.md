---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26250397d1e6e4e24a5c2a2c5af42ff961dfa7a2d1fba880e3361807451fd92a
title: Review and Redeploy Metadata and Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/review_and_redeploy_metadata_and_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.review_and_redeploy_metadata_and_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08f331f5a4615e7664a45394f0493726107d363c045e612e8ed9a779c909b087
description: Review a previous metadata deployment, update the metadata selection, and redeploy it to a target org. DX Inspector keeps the original metadata selected, so you can use Review and Redeploy without selecting all the metadata again.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Review and Redeploy Metadata and Data

Review a previous metadata deployment, update the metadata selection, and redeploy it to a target org. DX Inspector keeps the original metadata selected, so you can use Review and Redeploy without selecting all the metadata again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129784e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129784e78 ">To deploy metadata and configuration data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129784e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Review and Redeploy supports metadata deployments only. It doesn’t support data deployments.

1. Log in to your sandbox, scratch org, or Developer Edition org.
2. On DX Inspector, click ![DX Inspector icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/appdev_icon.png) to open the DX Inspector panel.
3. Click the **Change Management** tab.
4. Click the **Activity History** tab and locate the deployment that you want to redeploy.
5. In the deployment row, click the down arrow ![Down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_icon_action_list_item_dropdown.png) icon, and then select **Review and Redeploy**.
    
    DX Inspector opens the Change Management page and selects the metadata from the original deployment.
6. Review the selected metadata and update the selections as needed.
7. Confirm the target org and deployment settings, and then click **Deploy**.
    
    DX Inspector deploys the selected metadata to the target org. Review the deployment status and details in Activity History.

#### See Also

- [Deploy Metadata and Data to a Target Org](https://help.salesforce.com/s/articleView?id=platform.deploy_metadata_and_data_to_target_org.htm&release=264.0.0&type=5 "Move your metadata changes and configuration data from your current org to a target org. ")