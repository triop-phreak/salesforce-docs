---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f277ee58d60e8f7def0fb4d1ae5cf06ab180d27e05ebb4bbb2ef1dc088fb03d5
title: Connect the Service Process ID to the Intake Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_id_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_id_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13f982ddfbed72802c0fe6d975cb655183a23a27c5081f6c4fa1069fa09eb91d
description: Make sure that the intake form submits data to the correct service process record and triggers the exact fulfillment flows assigned to that service.
products:
  - Financial Services
release: "264"
---
# Connect the Service Process ID to the Intake Form

Make sure that the intake form submits data to the correct service process record and triggers the exact fulfillment flows assigned to that service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53494e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53494e75 ">To install a template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53494e75 ">Industry Service Excellence admin user</td>

          </tr>
        </tbody>
      </table>

After installing the service process template, you have a service process record and the required components. Link the specific service process record ID, which is the product ID for the service, to your Omniscript and flow orchestrator. This ID acts as the unique identifier that tells which service is requested. Linking this ID makes sure that the intake form submits data to the correct service process record, and triggers the specific fulfillment flow assigned to that service process.

Before you begin, make sure that you have the product ID generated for the service process record during the template installation.

Use one of these two methods to pass the product ID of the service process to the intake Omniscript.

1. Embed the product ID in the integration procedure that’s specific to a service process.
    
    Use this method if you’re setting up a single service process and want to hardcode the ID directly into the integration procedure of the service process.
    
    1. From the App Launcher, find and select **Omniscripts**.
    2. Open the new version of the Omniscript for the service process.
    3. Locate the integration procedure action element named **CreateCase**.
    4. Click the element to view its properties.
    5. Locate the integration procedure it calls.
    6. Open the integration procedure that you located.
    7. Click the dropdown menu next to Save, and then click **Create Version**.
    8. In the new version, click the **InvokeCreateCaseConnectAPI element**.
    9. Expand the Additional Input, Additional Output, and Failure Response section.
    10. In the Additional Input tab, add a new key-value pair.
    11. Enter productId as the key.
    12. Enter the alpha-numeric product ID of the service as the value.
    13. Save your changes.
    14. Activate the integration procedure.
    15. Return to your Omniscript.
    16. Confirm that the Omniscript references the active version of the integration procedure.
    17. Activate the Omniscript.
2. Map the product ID in the centralized mapping integration procedure.
    
    Use this method if you want to manage the product IDs to service process mappings for all your service processes in one central place without cloning and updating the integration procedures of individual service processes.
    
    1. Open the integration procedure called by your Omniscript's CreateCase integration procedure action element.
    2. Select the InvokeCreateCaseConnectAPI component.
    3. Expand the Additional Input, Additional Output, and Failure Response section.
    4. In the Additional Input tab, locate the svcCatalogItemDefApiName key.
    5. Copy the value associated with this key.
    6. From the App Launcher, find and select **Integration Procedures**.
    7. Open the ServiceProcess\_MapServiceNameToProductId integration procedure.
    8. Click the dropdown menu next to Save, and then click **Create Version**.
    9. Select the ServiceNameToProductIdMap component.
    10. In the Element Value Map section, locate the key that matches your svcCatalogItemDefApiName.
    11. Update the value for that key with your specific product ID.
    12. Save your changes.
    13. Activate the integration procedure.

The Intake Omniscript is now linked to the service process.