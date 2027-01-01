---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7b566e911342c56417139faf172cd4e714a78f193616dd493852f7b8ba693f1
title: Download and Deploy Static Resource Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_download_and_deploy_static_resource_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_download_and_deploy_static_resource_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb602acb6b303413ca819d7ea44b9cba4b562467264ab620df3cdec4bdb3f465
description: To seamlessly use preconfigured flows in Communications, Media, and Energy & Utilities managed package, you’ve to download the static resource files and deploy the flow components to your target org by using IDX Workbench.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Download and Deploy Static Resource Files

To seamlessly use preconfigured flows in Communications, Media, and Energy & Utilities managed package, you’ve to download the static resource files and deploy the flow components to your target org by using IDX Workbench.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d397392e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d397392e69 ">To download and deploy static resource files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d397392e69 ">
              <p>Salesforce CPQ Admin User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce CPQ Admin User Access</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Static Resource and select **Static Resources**.
2. Click the **cme\_sfdx\_datapacks** static resource file and click **View file** to download the file.
3. In your local system, create a folder named IDX\_Workbench.
4. Extract the contents of the cme\_sfdx\_datapacks zip file to the IDX\_Workbench folder.
5. In the IDX\_Workbench folder, create a file named sfdx-project.json, and copy this code in the file.
    
    ```json
    {
        "packageDirectories": [
            {
                "path": "salesforce_sfdx",
                "default": true
            }
        ],
        "namespace": "",
        "sfdcLoginUrl": "https://login.salesforce.com",
        "sourceApiVersion": "51.0"
    }
    ```
    
    Your files are now ready to use with IDX Workbench.
6. Install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html).
    
    Salesforce recommends that you use macOS with the Alpha version of IDX Workbench.
7. In the IDX Workbench application, add the IDX\_Workbench folder from your local system as a new repository.
8. Select the newly created repository as the source.
9. Set up the target org as the org that you want to upgrade to the latest version.
10. From Project dropdown, select **New Project**.
11. Enter a name for the project.
12. From the Salesforce Types dropdown, select all the items, and click **Fetch DataPacks**.
13. Move the data packs to **Selected Datapacks**, and click **Save**.
14. Save your changes to deploy the flow components.