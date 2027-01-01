---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8847aed3e53cf4e30895f4a3aff0381f11b3b9de8252b47cd4b61f5af3f0c581
title: Prepare Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_asset_fin_mgmt_setup_prep_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_fin_mgmt_setup_prep_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d622cab5ce504161d300c5b090a7b6fdd72ce537dd127ee5bb9768e7280f007a
description: Before you get started with Agentforce Asset Finance Management, configure your org with the required licenses, prepare your data records and set up required features to use this agent.
products:
  - Automotive
release: "264"
---
# Prepare Your Org

Before you get started with Agentforce Asset Finance Management, configure your org with the required licenses, prepare your data records and set up required features to use this agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

Make sure your org is provisioned with these licenses.

- AutomotiveFoundationAddOn
- EinsteinForAutomotiveAddOn
- UniversalCreditMetering
- AgentforceEmployeeAgentAddOn

Make sure these features are enabled.

- Setup> Feature Settings> Automotive Settings> Automotive
- Setup> Feature Settings> Automotive Generative AI
- Setup> Feature Settings> Automotive Generative AI> Automotive Agents
- Setup> Feature Settings> Vehicle and Asset Finance

For details about the customer data and Salesforce objects used in the template's actions, see [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&type=5&language=en_US).

1. [Enable person accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US).
2. [Connect your salesforce and mulesoft instances](https://help.salesforce.com/s/articleView?id=ind.connect_to_mulesoft_instance.htm&type=5&language=en_US) and [enable integrations](https://help.salesforce.com/s/articleView?id=ind.enable_integration_assets.htm&type=5&language=en_US).
    
    For more details about Mulesoft direct integrations, refer [Get Started with MuleSoft Direct Integrations](https://salesforce.vidyard.com/watch/J51LSyxDmBjyopE3Enxaob).
3. Get API credentials from the MuleSoft Anypoint Platform.
    1. Log in to your MuleSoft Anypoint Platform account.
    2. From the navigation menu, select **Exchange**.
        
        Make sure your business group is the same as the one you used to enable integrations in step 2.
    3. Go to **My Applications**.
    4. Search for your application using the org ID available on the Salesforce Setup page.
    5. Go to your application and access the Client ID and Client Secret.
4. [Create Integration Definitions](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US) with these apex classes.
    
    AutoFinSvcProc.AssetFinPymtTermModEligibility
    
    AutoFinSvcProc.AutoFinclSrvcsPymtDfrEnrlIntegPrvd
    
    AutoFinSvcProc.AutoFinclSrvcsPymtDueDtModEnrlIntegPrvd
5. Configure your company logo for customer emails.
    1. Click your Avatar in the top right-hand side of the screen.
    2. Select Switch to **Salesforce Classic**.
    3. On the Documents tab, click **New**.
        
        If the documents tab is not visible, click the + icon on the tabs bar and select Documents.
    4. Enter a name for the document.
    5. Select **Externally Available Image**.
    6. Select a storage folder.
    7. Click **Choose File** and upload your image.
    8. Click **Save**.
    9. On the Documents tab, open your uploaded image.
    10. Right click on the image and select **Copy Image Address**.
6. Update the flows within the agent actions to update the image URL.
    1. Clone the Send Email On Payment Terms Modification and Update Case Related to Service Catalog Request flows.
    2. Paste the copied image URL from step 5. in the HeaderImageUrl constant in these flows.
7. Clone and update the flow orchestrators Process Payment Deferral Request and Process Payment Due Date Modification Request with the updated flows from step 6.
8. Set up the service processes.
    1. From Setup, in the quick find box, find and select Service Process Studio.
    2. Click **New Service Process**.
    3. Click **Create from Template**.
    4. Select **Payment Deferral** or **Payment Due Date Modification**.
    5. Click **Save and Launch**.
    6. Enter a process name and unique API name.
    7. Update the short and long description.
    8. Save your changes.
9. Update the page layouts with the Source System ID field.
    1. In Setup click **Object Manager**.
    2. In the search box, enter and select Financial Account.
    3. Click **Page Layouts** and select **Financial Account Layout**.
    4. In the Quick Find box, enter Source System ID.
    5. Drag the Source System ID field to the Information pane.
    6. Save your changes.
    7. From the App Launcher, select **Finance Console for Automotive**.
    8. From the Finance Console for Automotive app menu, click **Financial Accounts**.
    9. Select a Financial Account.
    10. Update the Source System ID field with your core banking system ID.