---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5970c8f6484aa652fc275bec19487a5651ac60a9791f652684fec149564414d
title: Deploy Lightning Web Components (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_deploy_lightning_web_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_lightning_web_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 016fe45005242a2f9e5d359ec1d526a40b89ff6728ed6d84099a661796de27bb
description: For the managed package runtime, deploy new Lightning web components or change existing components from your local development environment with Visual Studio and Salesforce DX or IDX Workbench.
products:
  - Omnistudio
release: "264"
---
# Deploy Lightning Web Components (Managed Package)

For the managed package runtime, deploy new Lightning web components or change existing components from your local development environment with Visual Studio and Salesforce DX or IDX Workbench.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To set up your development environment for managing and deploying your components, see [Set Up Lightning Web Components (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_up_lightning_web_components.htm&release=264.0.0&type=5 "For the managed package runtime, to manage and develop Omnistudio Lightning web components, use Visual Studio Code with Salesforce DX or IDX Workbench. Both development approaches have source control. Salesforce DX integrates with Visual Studio Code. IDX Workbench lets you deploy components from one sandbox or dev org to another, such as a production org, and compare source and target files.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310631e56">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d310631e56 ">
              <p style="margin-bottom:0;">Available beginning with Vlocity Insurance and Health Summer '19 and
                Vlocity CME Fall '19.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open your project in Visual Studio.
2. Make sure you have Salesforce DX or IDX Workbench installed. To install Salesforce DX or IDX Workbench, see [Salesforce DX Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm).
3. In the terminal, run the following command to deploy changes to your org:
    
    ```
    sf project deploy start
    ```
    
    For more on deploying components to your org with Visual Studio, see [Analyze Your Code and Deploy It to Your Org](https://trailhead.salesforce.com/content/learn/projects/set-up-your-lightning-web-components-developer-tools/analyze-your-code-and-deploy-it-to-your-org).