---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91b0c92d53070775a0cf6351b63cded2bcfb5de9d06442a1b29ec9b477363688
title: Package the Disclosures for Distribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_package_disclosures_for_distribution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_package_disclosures_for_distribution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6718cf110c053d6003b0176a6dea1a33c424840545afae5c1e586f5aa517f64d
description: You can package your disclosures to distribute to other Salesforce users and organizations, including those outside your company.
products:
  - Net Zero
release: "264"
---
# Package the Disclosures for Distribution

You can package your disclosures to distribute to other Salesforce users and organizations, including those outside your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:38.02281368821293%">
          <col style="width:61.97718631178707%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d9762e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9762e63 ">To create questionnaire and Omnistudio form:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9762e63 ">Omnistudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9762e63 ">To create packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9762e63 ">Create AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. Create a manifest file **package.xml** for the Omnistudio components. Here’s an example of a manifest file.
    
    ```markup
    <?xml version="1.0" encoding="UTF-8"?>
    <Package xmlns="http://soap.sforce.com/2006/04/metadata">
        <types>
            <members>OMNISCRIPT_CONFIGURATION_API_NAME</members>
            <name>Omniscript</name>
        </types>
        <types>
            <members>DATA MAPPER1</members>
            <members>DATA MAPPER2</members>
            <name>OmniDataTransform</name>
        </types>
        <version>56.0</version>
    </Package>
    ```
2. Install and configure the Salesforce CLI. See [Install Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm).
3. To create a Salesforce DX project, open a command terminal and enter this command.
    
    ```java
    sf project generate --name MyProject 
    ```
4. To log in to your source org, enter this command:
    
    ```java
    sf org login web --instance-url ORG_URL
    ```
5. To retrieve the Omniscript components as an XML file based on the manifest file, enter this command:
    
    ```java
    sf project retrieve start --manifest PATH/package.xml --target-org USER_NAME
    ```
6. Create a static resource from the Omniscripts components:
    1. From Setup, in the Quick Find box, enter Static Resources and select **Static Resources**.
    2. Click **New**.
    3. Enter a static resource name.
    4. Click **Choose File** to select the Omniscript XML file that you retrieved.
    5. To provide unrestricted access to the authenticated user, set cache-control to **public**.
    6. Save your changes.
        
        Verify that the static resource appears in the static resources list.
7. Create a managed package:
    1. From Setup, in the Quick Find box, enter Packages and select **Package Manager**.
    2. Click **New**.
    3. Enter a package name and select the default language of all component labels in the package.
    4. Enter the optional values.
    5. Select **Managed**.
    6. Save your changes.
8. Add components to your package.
    1. From Setup, in the Quick Find box, enter Packages and select **Package Manager**.
    2. Open the managed package you created.
    3. Click **Add**.
    4. From the Component Type dropdown, select **AssessmentQuestionSetConfig**.
    5. Select the components you want to add and click **Add To Package**.
    6. Repeat these steps for **AssessmentQuestionConfig**, **DisclosureType**, **DisclosureDefinition**, and **DisclosureDefinitionVersion**.
9. Add static components to your package.
    1. From Setup, in the Quick Find box, enter Packages and select **Package Manager**.
    2. Open the managed package you created.
    3. Click **Add**.
    4. From the Component Type dropdown, select **Static Resource**.
    5. Select the static resource that you created and click **Add To Package**.
10. To upload the package to AppExchange, click **Upload**.
11. Enter the version name and the version number.
12. Click **Upload**.
    
    You can use the Installation URL to install the package. See [Install Unlocked Packages from a URL](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_unlocked_pkg_install_pkg_ui.htm).

#### See Also

- [_Second-Generation Managed Packaging Developer Guide:_ Develop Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev_2gp_developing_2gp_packages.htm)
- [_Salesforce DX Developer Guide:_ How Salesforce Developer Experience Changes the Way You Work](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm)
- [_Salesforce DX Developer Guide:_ Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_top.htm)