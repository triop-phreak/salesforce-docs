---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7edbcb8e0cffecb2760e0d87172332a70b46699b998d230055f6a719048d43cc
title: Configure Context Service Definitions for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_cntxt_svc_defn_ucm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cntxt_svc_defn_ucm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63929e0f1f77b8055c3a7cdb7d8c148f3a6dfc5af0a95d45bb7af7fb61c8da62
description: Synchronize your intake forms with your Salesforce records to automatically pre-fill known customer details. Setting up these connections guarantees that you capture and route any new data to the appropriate target fields.
products:
  - Financial Services
release: "264"
---
# Configure Context Service Definitions for Service Processes

Synchronize your intake forms with your Salesforce records to automatically pre-fill known customer details. Setting up these connections guarantees that you capture and route any new data to the appropriate target fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d302698e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d302698e75 ">To create and activate a context definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d302698e75 ">Product Catalog Management Designer OR Financial Services Cloud Extension OR FSC
              Service</td>

          </tr>
        </tbody>
      </table>

Certain service processes use a predefined data model to store complex information. To use the predefined data model, configure context definitions. Context definitions connect your Salesforce records with the service intake form. The read mapping brings existing customer data into the form. The write mapping saves the data submitted in the form into the correct Salesforce fields. Generating the required Apex classes provides the code to run these data transfers.

Complete the context definition configuration before you install the service process template.

Perform this task only if you’re setting up these service processes:

- Transfer Funds to Own Account
- Transaction Dispute Management
- Initiate Vehicle First Notice of Loss
- Report First Notice of Loss for Homeowners
- Manage Complaints

Before you begin, assign the Context Service Admin and Context Service Runtime permissions sets to your users. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).

1. From Setup, in the Quick Find box, enter Context Service Settings, and then select **Context Service Settings**.
2. Turn on **Context Definitions**.
    
    After you turn on this setting, under Context Definitions in Setup, you can see the FNOLContext\_\_stdctx, TfrFundCtxt\_\_stdctx, and TrxnDisputeCtx\_\_stdctx context definitions.
3. From Setup, in the Quick Find box, enter Unified Catalog, and then select **Unified Catalog**.
4. In the Context Definitions for Unified Catalog section, click **New**.
5. Select the context definition that’s relevant to your service process. For example, select **TfrFundCtxt\_\_stdctx** as the context definition for Transfer Funds to Own Account service process. Select **TrxnDisputeCtx\_\_stdctx** as the context definition for Transaction Dispute Management service process. Select **FNOLContext\_\_stdctx** as the context definition for Initiate Vehicle First Notice of Loss or Report First Notice of Loss for Homeowners service process. Select **ManageComplainstContext** as the context definition for Manage Complaints service process.
6. Select the default values for read mapping and write mapping.
7. Click **\+ New Apex Class**.
    
    This action opens a dialog to automatically generate the necessary Apex classes based on the context definition.
8. Copy the generated Apex code.
9. In a new browser tab, go to Apex Classes in Setup and create an Apex class by using the copied code.
10. Return to the generation dialog, and then click **Next Node** to go to the next generated Apex class.
11. Copy the code and create the next Apex class in Setup. Repeat this process until you create all the generated Apex classes.
12. Reload the Unified Catalog setup page to register the newly created classes.
13. In the Context Definitions for Unified Catalog section, click **New** again.
14. Select your context definition, read mapping, and write mapping.
15. In the Apex Class field, select the last Apex class that you created for the service process.
16. Save your changes.

#### See Also

- [_Salesforce Help:_ Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&language=en_US)