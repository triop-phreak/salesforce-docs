---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb3bcf23db9c67599d7c17e4c5673034e34379f8be218e8915e7f1aed9bf25c5
title: Goodwill Repair
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_psc_set_up_goodwill_repair_svc_proc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_psc_set_up_goodwill_repair_svc_proc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 640cffd2dc0c47cd027daca39552ce5adce28ff089d9a38f99e4318c9b8714cd
description: Dealers or original equipment manufacturers can use the Goodwill Repair service process to support customers who request repair assistance for their vehicles or assets. Through this process, dealers can select the customer's vehicle or asset, review existing warranty coverage, choose the relevant work order, and capture comments to support the goodwill request. A case is then created for the Warranty Administrator, who reviews the customer's claim history and past work orders, assessing the request in the context of the customer's service relationship and prior repair patterns. The Warranty Administrator decides whether a goodwill claim should be raised, determines the contribution percentages to apply to each line item, and records the reasoning behind those decisions. This ensures that goodwill is extended consistently and fairly, helping strengthen customer loyalty while maintaining clear governance over discretionary repair costs.
products:
  - Automotive
release: "264"
---
# Goodwill Repair

Dealers or original equipment manufacturers can use the Goodwill Repair service process to support customers who request repair assistance for their vehicles or assets. Through this process, dealers can select the customer's vehicle or asset, review existing warranty coverage, choose the relevant work order, and capture comments to support the goodwill request. A case is then created for the Warranty Administrator, who reviews the customer's claim history and past work orders, assessing the request in the context of the customer's service relationship and prior repair patterns. The Warranty Administrator decides whether a goodwill claim should be raised, determines the contribution percentages to apply to each line item, and records the reasoning behind those decisions. This ensures that goodwill is extended consistently and fairly, helping strengthen customer loyalty while maintaining clear governance over discretionary repair costs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15301e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15301e71 ">To assign permission sets to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15301e71 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you enable the features as an admin, make sure you have the Automotive Foundation User permission set assigned to yourself and you have the System Administrator profile.

- **[Customize the Goodwill Repair Flow for Dealers](https://help.salesforce.com/s/articleView?id=ind.auto_psc_set_up_goodwill_repair_svc_proc_for_dealers.htm&release=264.0.0&type=5)**  
    For original equipment manufacturers (OEM), users are usually identified through Partner User records, where the Account is directly linked to the User profile. For dealerships, users are usually Standard Users. Since Standard User records don't natively link to a dealership Account, use the Branch Management data model to identify the dealership that the user represents. Update the Create Goodwill Repair Claim flow for enabling this.

## Permissions and Features

1. Enable these features.
    - Setup> Feature Settings> Automotive
    - Setup> Feature Settings> Manufacturing> Warranty Lifecycle Management
    - Setup> Feature Settings> Omnistudio Settings> Omnistudio Metadata
2. Assign these permission sets to users.
    - Automotive Foundation User
    - Claim Management Foundation
    - Industry Service Excellence
    - Omnistudio Admin
    - Omnistudio User
    - Unified Catalog Admin
    - Warranty Lifecycle Management Psl

## Install the Service Process Template

Install and deploy the Unified Catalog template for Goodwill Repair.

1. From App Launcher, search and select Unified Catalog.
2. Go to the Home tab.
3. Click **Templates**.
4. Search for and select Goodwill Repair.
5. Install the template.
    
    A Product2 record is created. Copy the ID of the Product2 record from the URL. For example, 01tLT00000Avq2XYAR.

## Update the Intake Omniscript

Enable the OmniStudio Metadata setting. For more information, see [Enable OmniStudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&language=en_US&type=5).

Update the AssetManagementGoodwillRepair Omniscript with the product ID of your service process.

1. From the App Launcher, search for and select **Omniscripts**.
2. Select **AssetManagementGoodwillRepair**.
3. Click **New Version**.
4. Update the product ID of your service process.
    1. In the first Set Values component, click **Add Element Value**.
    2. For Element Name, enter ProductId.
    3. For Value, paste the copied Product2 ID from the Install the Service Process Template task.
5. Save and activate your Omniscript version.

## Update Flow Orchestrator

Update the Process Goodwill Repair flow orchestrator.

1. In Setup, in the Quick Find box, search for Flows, and then click **Flows**.
2. Open the **Process Goodwill Repair** flow orchestrator and click **Save As New Orchestration**.
3. Add new details and save your changes.
4. In the Start element, click **Edit**.
5. In the Formula field, enter the formula, {!$Record.SvcCatalogItemDefinition.DeveloperName}='GoodwillRepair' || {!$Record.Product.Id}=’<>’
    
    Paste the copied ID of the Product2 record from the URL in the Install the Service Process Template task in place of the <> in the formula. For example, {!$Record.SvcCatalogItemDefinition.DeveloperName}='GoodwillRepair' || {!$Record.Product.Id}='01tLT00000B9iUvYAJ'
6. Save your changes.
7. Activate the flow orchestrator.

## Activate the Service Process Template

Activate the Unified Catalog template for Goodwill Repair installed above.

1. From App Launcher, search for and select Unified Catalog.
2. From the navigation menu, select **Service Processes**.
3. Open Goodwill Repair.
4. Save your changes.
5. Click **Activate**.

## Configure Action Launcher

1. Create an Action Launcher Deployment.
    1. From Setup, in the Quick Find box, enter Action Launcher, and then select **Deployments**.
        
        If you can't see Action Launcher, contact your Salesforce admin to get the Industries Service Excellence permission set.
    2. Click **New Deployment**.
    3. Click **Next**.
    4. Enter Unified Catalog as the label and API name for the deployment.
    5. In Guidance to Show, select **Omniscripts**.
    6. Click **Next**.
    7. Move **Account** from Available Objects to Selected Objects.
    8. Click **Next**.
    9. In Select actions to add, select the **AssetManagementGoodwillRepair** action.
    10. Click **Next**.
    11. In Select Frequently Used Actions, add the Action API Name **AssetManagementGoodwillRepair** Omniscript.
    12. Save your changes.
2. Add the Action Launcher component to the Account Page.
    1. In Setup, click **Object Manager**.
    2. In the Quick Find box, enter Account, and then select **Account**.
    3. Click **Lightning Record Pages** and select **Account Record Page**.
    4. Click **Edit**.
    5. On the Components tab, add Action Launcher to the record page.
    6. In the properties pane, in the Action Launcher Configuration, select Unified Catalog.
    7. Save and activate your changes.

## Add Components to Record Pages

1. Add the ECM Service Catalogue Attributes component to the Case Page.
    1. In Setup, click **Object Manager**.
    2. In the Quick Find box, enter Case, and then select **Case**.
    3. Click **Lightning Record Pages** and select **Case Record Page**.
    4. Click **Edit**.
    5. From the Components tab, drag and drop a tab onto the record page.
    6. From the Components tab, drag and drop the ECM Service Catalogue Attributes component on the tab.
    7. Save your changes.
2. Add the Orchestration Work Guide component to the Case Page.
    1. In Setup, click **Object Manager**.
    2. In the Quick Find box, enter Case, and then select **Case**.
    3. Click **Lightning Record Pages** and select **Case Record Page**.
    4. Click **Edit**.
    5. From the Components tab, drag and drop the Orchestration Work Guide component on the right page on the record page.
    6. Save your changes.
3. Add related lists for past work orders and claims to the Case Page.
    1. In Setup, click **Object Manager**.
    2. In the Quick Find box, enter Case, and then select **Case**.
    3. Click **Lightning Record Pages** and select **Case Record Page**.
    4. Click **Edit**.
    5. On the tabs component, click **Add Tab**.
    6. For Tab Label, select Custom, and for Custom Label, enter Work Orders.
    7. From the Components tab, drag and drop the Dynamic Related List - Single component to the tab.
    8. For Parent Record, select **Account Name**.
    9. For Related List, search for and select **Work Orders**.
    10. Select the related list fields as per requirements.
    11. Repeat these steps for the Claims related list, name the tab Past Claims, and select Claims for the Related List field on the Dynamic Related List - Single component.
    12. Save and activate your changes.

## Set Up an Approval Process

Create an approval process associated with the Claim object for the fulfillment flow. See [Create Approval Processes](https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_approval_processes.htm&type=5&language=en_US).

## Set Up Required Records

1. [Enable person accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&language=en_US&type=5).
    
    Make sure the person account records have values for the Name, Type, Email, and Phone fields.
2. Set up [asset](https://help.salesforce.com/s/articleView?id=ind.auto_create_assets.htm&type=5&language=en_US) records.
    
    Make sure the asset records have values for the Asset Name, Purchase Date, Manufacture Date, Status, and Serial Number fields. The customer account information should be referenced in the asset records by making sure the Account ID field is populated.
3. Optionally, set up [vehicle](https://help.salesforce.com/s/articleView?id=ind.auto_vehicle_fields.htm&type=5&language=en_US) and [vehicle definition](https://help.salesforce.com/s/articleView?id=ind.auto_create_vehicle_definitions.htm&type=5&language=en_US) records.
    
    The customer account and asset should be referenced in the vehicle records by making sure the Account ID and Asset ID fields are populated.
4. Set up work orders from the related lists of the assets.
    
    Make sure at least one work order is present in open status, that is New or In Progress. The list of work orders is filtered to show results from the six months preceding the current date.
5. Set up work order line items from the related lists of the work orders.
    
    Make sure there’s a valid open work order with valid work order line items, as the contribution percentage is captured against these line items for the service process.
6. Set up [asset warranty](https://help.salesforce.com/s/articleView?id=ind.auto_warrantycreate_asset_warranties_in_automotive_cloud.htm&type=5&language=en_US) records for the assets and work orders.
    
    Make sure to associate the asset warranties with the corresponding asset IDs. The list of asset warranties is filtered to show results with dates ranging from one month to three years from the current date.
7. Set up [products for work order line item](https://help.salesforce.com/s/articleView?id=ind.mfg_revenue_management_features.htm&type=5&language=en_US) records.
8. Set up [product](https://help.salesforce.com/s/articleView?id=ind.auto_products_vehicles.htm&type=5&language=en_US) records for vehicles.

## Raise a Goodwill Repair Request

1. On the customer’s Account record page, in Action Launcher, select the action for Goodwill Repair.
2. Select an asset or a vehicle.
3. Click **Next**.
4. Review the warranty coverage details.
    
    You can search for different asset warranties by using attributes, such as the Warranty Type, Days Out of Warranty, Status, Asset Warranty Number, Start Date, and End Date.
5. Click **Next**.
6. Select an open work order for the selected asset or vehicle.
    
    Make sure there are open work orders for the select asset or vehicle.
7. Optionally, add any comments to be addressed.
    
    Dealer reps or reps at Original Equipment Manufacturers can add in their comments before raising a goodwill claim.
8. Click **Submit**.
    
    A case is created for the service process request. Review the details of the service process on the case record page, such as the Unified Catalog attributes, Past Work Orders, and Past Claims for the customer account.

Review the details of the service process on the case record page and track the case closure.

## Review and Submit a Goodwill Repair Request

Dealer Warranty Administrators can review the details of the goodwill repair request raised.

1. Go to the created case record page and on the Orchestration Work Guide, click **Start**.
2. Select the work order line items applicable for goodwill.
3. Enter the Dealer and Original Equipment Manufacturer (OEM) contribution percentages against each selected work order line item, as relevant.
    
    The combined contribution percentage must not exceed 100%, as the customer contribution is implicit and accounts for the remaining share.
4. Confirm your changes.
5. Click **Next**.
6. Enter a reason for the goodwill contribution.
7. Add a summary, if required.
8. Click **Next**.
9. Confirm and finish the work item.
    
    After the submission is successful, a claim is submitted and the total claimed amount and payment detail records are updated automatically. Corresponding claim item, claim coverage, and claim coverage payment detail records are also created. An email is sent to the customer with the confirmation of a claim raised and the case is closed.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

A customer brings their Neo Engine S95 asset to Dream Dallas Dealers for a repair request. The dealer raises a Goodwill Repair request on behalf of the customer, as the asset's warranty coverage does not fully address the repair costs.

The dealer creates a work order for the repair with the following five work order line items:

- Engine oil seal replacement
- Cylinder head gasket repair
- Fuel injector cleaning
- Coolant pump replacement
- Air filter replacement

After initiating the goodwill repair service process from Action Launcher, the dealer selects three of the five line items, Engine oil seal replacement, Cylinder head gasket repair, and Coolant pump replacement, as eligible for goodwill consideration and submits the request along with supporting comments.

A case is created and routed to the Warranty Administrator at Neo Motors.

The Warranty Administrator reviews the customer's claim history and past work orders, and determines the contributions for each selected line item as follows:

  
| Work Order Line Item | Dealer Contribution | OEM Contribution |
| --- | --- | --- |
| Engine oil seal replacement | 40% | 50% |
| Cylinder head gasket repair | 30% | 60% |
| Coolant pump replacement | 50% | 30% |

On submission, the system generates the following records for the goodwill request:

- 1 Claim record against the work order.
- 1 Claim Item that consolidates the goodwill request.
- 3 Claim Coverage records, one for each selected line item, capturing the Dealer and OEM contribution percentages.
- 3 Claim Coverage Payment Detail records, capturing the payment breakdown for each contribution.

This enables Neo Motors to extend goodwill support to the customer in a structured manner, while maintaining clear governance over the dealer and OEM contribution shares for each repair line item.