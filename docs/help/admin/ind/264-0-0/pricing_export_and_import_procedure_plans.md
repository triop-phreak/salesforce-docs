---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dec40ebd5a4224a99886b468e8efd41412dd3aebccc5f196d060eef030b11091
title: Export and Import Procedure Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_export_and_import_procedure_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_export_and_import_procedure_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 238e131196eb3624c1ded6ad78a5e0db0594f77658e9e3607e6b2c44a3a59206
description: Package procedure plans to export and import them across Salesforce orgs.
products:
  - Revenue Cloud
release: "264"
---
# Export and Import Procedure Plans

Package procedure plans to export and import them across Salesforce orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d246356e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246356e79 ">To deploy and use a procedure plan package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246356e79 ">
              <p>Procedure Plan Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time</p>
            </td>

          </tr>
        </tbody>
      </table>

Key considerations before exporting a procedure plan:

- You can't deploy a packaged procedure plan by using an installation URL.
- When packaging a Procedure Plan or Pricing Procedure, include only the specific plan or procedure in the package.xml file. Remove all other dependencies from the file to ensure a successful import to the target org.
- Second-Generation Packaging isn't supported.
- The state of the source Salesforce org takes precedence over the target org.
- Before importing the procedure plan, make sure you package, export, and import all dependencies in this order: Context definitions > Decision tables > Pricing procedure.
- The minimum API version required is 66.0.

## Package a Procedure Plan

1. From Setup, in the Quick Find box, find and select **Package Manager**.
2. Click **New**.
3. In the Create a Package window, specify a package name, and, if needed, a description.
4. Save your changes.
5. In the Package Detail window, on the **Components** tab, click **Add**.
6. Select the component type as **Procedure Plan Definition**.
7. Click **Add to Package**.
8. Make a note of the package name.

## Retrieve the Packaged Procedure Plan

1. Open [**Salesforce Bench Press**](https://chromewebstore.google.com/detail/workbench-app-extension-f/oijanebagkahlajooigcaegjkmhcgjlc) and connect it to your source org.
2. Under **Metadata**, go to **Retrieve**, and then paste the package name.
3. Click **Retrieve**.
4. When the retrieval succeeds, first click **Fetch**, and then click **Download**.
5. Unzip the downloaded package.
6. Open the package.xml file, and remove all dependencies except the procedure plan.
7. Save the package.xml file.
8. Compress the package folder.

## Import the Packaged Procedure Plan

1. Log in to the target Salesforce org.
2. Go back to Workbench and connect it to your target org.
3. Select the **Deploy** tab.
4. Upload the packaged procedure plan.
5. Check **Single Package**.
6. Select **Deploy**.

From Setup, in the Quick Find box, enter Procedure Plan Definitions, and then select **Procedure Plan Definitions**. Verify if the procedure plan was imported successfully.