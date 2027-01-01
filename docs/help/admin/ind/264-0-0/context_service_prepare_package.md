---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 742d062d4eb99d2d214a051069245002b4c656b96b4cdb1ff17173c496db92cd
title: Prepare a Context Definition Package from Source Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_prepare_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_prepare_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 682e54a668b77811fbc27951b576d2fd5faee6c16a9886c43766db10971589ea
description: Create a new package with your context definitions, or upload an existing package with their associated context definitions to reuse them in other organizations. When creating a context definition package, the custom objects and fields associated with the context definition are automatically included in the package.
products:
  - Manufacturing
release: "264"
---
# Prepare a Context Definition Package from Source Organization

Create a new package with your context definitions, or upload an existing package with their associated context definitions to reuse them in other organizations. When creating a context definition package, the custom objects and fields associated with the context definition are automatically included in the package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1237e74">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1237e74 ">To create a new package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1237e74 ">Context Service Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1237e74 ">To upload an existing package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1237e74 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

## Create a Context Definition Package

1. From Setup, in the Quick Find box, enter Package Manager, and then select **Package Manager**.
2. Click **New**.
3. In the Create a Package window, give your package a name and, choose to add details in the optional Description field.
4. Save your changes.
5. In the Package Detail window, select the Components tab and click **Add**.
6. Select a **Component Type**. You can select one or more component names from the displayed list.
7. Click **Add to Package**.
8. On the Package Detail page, click **Upload**.
9. Enter a Version Name. Edit the Version Number or use the auto-populated value. If needed, enter a description and set a password to protect the package.
10. Click Upload.

## Upload an Existing Context Definition Package

1. From Setup, in the Quick Find box, enter Package Manager, and then select **Package Manager.**
2. From the Package List, select a package.
3. Select one or more components from the list and click **Add**.
4. Select a Component Type. You can select one or more component names from the displayed list.
5. Click **Add to Package**.
6. On the Package Detail page, click **Upload**.
7. Enter a Version Name. Edit the Version Number or use the auto-populated value. If needed, enter a description and set a password to protect the package.
8. Click **Upload**.