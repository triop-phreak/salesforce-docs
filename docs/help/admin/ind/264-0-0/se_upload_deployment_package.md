---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cebb7e12492494ed8f56c5660ad954061d250cc6161f2908abdd3ceaaa7b567
title: Upload a Deployment Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_upload_deployment_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_upload_deployment_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9daf27e84ade86465dde93cd5b6ced6103617aa46fec4a81c80c1097101fd93f
description: Upload the deployment package containing the mobile app customizations to the sync app and then assign users who can use the deployment package.
products:
  - Consumer Goods
release: "264"
---
# Upload a Deployment Package

Upload the deployment package containing the mobile app customizations to the sync app and then assign users who can use the deployment package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1040e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1040e69 ">To upload a deployment package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1040e69 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, create deployment package of the customized mobile app features in [Visual Studio Code Based Modeler](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_create_a_deployment_package.htm&type=5&language=en_US). You can upload a deployment package zip of a maximum of 10 MB from the Deployment Packages page in Salesforce. To upload a deployment package that exceeds 10 MB, use the Upload New Version option in Salesforce Files.

1. From the App Launcher, find and select **Sync Management**.
2. Click **Deployment Packages**.
3. Click **New**.
4. Enter a name and description for the deployment package.
5. Click **Choose File**, and then select a deployment.zip file.
6. Save your changes.
7. To create a deployment package assignment:
    1. In the Deploy Package Assignment section, click **New**.
    2. To assign the package to all users, select the record type as **All**. To assign the package to a specific user, select the record type as **User**.
    3. In the Publishing Date field, enter the date and time that you want the package to be available for deployment.
    4. In the Installation Deadline field, enter the date and time that you want to install the deployment package.
    5. Save your changes.