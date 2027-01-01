---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 011bdb3ff040427eed601af6e0d05b30dc5f6f289ecbd4785f1023fed1801608
title: Install Salesforce CLI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_deploy_source_code_using_sfdx.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_deploy_source_code_using_sfdx.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26b41875bba6a1c4c846149d3c2ed20b2135e178c35f5780b2acc0f303221cec
description: You need Salesforce CLI, which is a Salesforce DX tool, to deploy your source code.
products:
  - Consumer Goods
release: "264"
---
# Install Salesforce CLI

You need Salesforce CLI, which is a Salesforce DX tool, to deploy your source code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To download and install Salesforce CLI, go to [https://developer.salesforce.com/tools/salesforcecli](https://developer.salesforce.com/tools/salesforcecli), and follow the instructions.
2. To authenticate your org by using the web server flow, run this command:
    
    ```
    sf org login web --alias <alias>
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note Your alias can be anything that distinguishes your org from other orgs.
3. Use this command to view the list of logged-in orgs:
    
    ```
    sf org list
    ```

#### See Also

- [Salesforce CLI Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)
- [_Salesforce CLI Command Reference_: sfdx](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference.htm)