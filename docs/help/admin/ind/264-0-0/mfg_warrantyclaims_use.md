---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 195ca76b09ab3393e4f46ee4852eb9f8c216209ace97addb1827dd19a51381bf
title: Create Claims by Using the Warranty Claims Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warrantyclaims_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warrantyclaims_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e1050821bd1b16a2f721abdbdc68716cffe54d9ee08436d06ce13f3cc0c143f
description: Partners can raise claims by using the Warranty Claims prebuilt app. Use the prebuilt app in the Salesforce mobile app or in the Salesforce desktop site.
products:
  - Manufacturing
release: "264"
---
# Create Claims by Using the Warranty Claims Prebuilt App

Partners can raise claims by using the Warranty Claims prebuilt app. Use the prebuilt app in the Salesforce mobile app or in the Salesforce desktop site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84086e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84086e63 ">To use the Warranty Claims prebuilt app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84086e63 ">
              <ul>
                <li>Warranty Lifecycle Management Psl permission set</li>

                <li>Warranty Lifecycle Management for Experience Cloud Psl permission set</li>

                <li>Omnistudio User permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Salesforce mobile app.
2. From the App Launcher, find and select **Omnistudio**.
3. Create a claim.
    1. Go to **New Warranty Claim**.
        
        You can add this component to any entity. To create a warranty claim, add the claim to the **Asset** entity.
    2. From the list view, open the claim record for the warranty claim that you wish to raise a warranty claim for.
        
        The warranty claim record can be in any state.
    3. Enter a unique claim number.
    4. Enter the name of the dealer.
    5. Select the claim type and severity of the claim.
    6. Enter the reason why the claim is being raised.
    7. If necessary, write a summary of the claim information.
    8. Click **Next**.
4. Update the asset and repair information.
    1. Enter the asset name.
    2. If necessary, select the fault date and enter the usage information.
    3. If necessary, enter the serial number, repair date, and usage unit of measure.
    4. Enter the causal part and fault code information.
    5. Click **Next**.
5. Add the payment details.
    1. Update the payment details for the claim.
6. Upload the supporting documents.
7. Click **Next**.
8. Review the summary and make changes, if necessary.
9. Click **Submit**.

You can review the claim details, including information such as the claim coverage and claim items on the Claims page.