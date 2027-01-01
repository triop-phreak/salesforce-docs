---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4561f229608ccee7f51f5122c13b5608637d11e17b817644d2b4d53b7da680f
title: Import Additional Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_deploying_adtnl_metadata_workbench.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_deploying_adtnl_metadata_workbench.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c02349871357fcbf3b869e04751a0c6330997b534f2853659c75faaab1f183e
description: Additional metadata contains permission sets and approval processes.
products:
  - Consumer Goods
release: "264"
---
# Import Additional Metadata

Additional metadata contains permission sets and approval processes.

### Required Editions

Install Salesforce CLI and authorize it for use with your Salesforce org.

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

1. Download metadata from the additional\_metadata folder in Static Resources.
2. Extract the cgcloud\_\_additional\_metadata.zip file.
    
    Inside the extracted folder, you can see a file named package.xml and the folders: permissionsets and approvalProcesses. The additional\_metadata folder contains the admin and user permission sets, and the TPM Batch User permission set from static resources. The other batch user-related permission sets are available in the CG Cloud managed package.
3. Move the extracted folder into the directory where you have installed Salesforce CLI.
4. Open the command prompt in Windows or the Terminal in Mac.
5. Go to the directory where you’ve installed the Salesforce CLI.
6. Run this Salesforce CLI command: `sf project deploy start --metadata-dir additionalMetadata --target-org ALIAS --wait 5`.
    
    Use these options with your command:
    
    - project deploy start enables the deployment of metadata by using the metadata API.
    - \--metadata-dir additionalMetadata specifies the name of the folder that contains the metadata files. If you’re using Windows, specify the complete path to the folder that contains the metadata files.
    - \--target-org ALIAS specifies the alias of the Salesforce org linked to your Salesforce CLI.
    - \--wait 5 specifies the number of minutes to wait for the command to finish before timing out.

#### See Also

- [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy.htm)