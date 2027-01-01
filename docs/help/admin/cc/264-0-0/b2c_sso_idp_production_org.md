---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad5ca51e7ac0a4dda08df7e9daf848a41d7ddc8b9457f9213ccf75aacecbd378
title: Configure SSO to a Salesforce IdP Production Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_sso_idp_production_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_sso_idp_production_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae3453c9fe6ca359df5e787c7d01ce28ee7462df98f89a76179f144e9595ca92
description: If your B2C Commerce instance connects to a Salesforce production org, configure a login flow so the Merchant Agent can work. No Auth Provider setup is required.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure SSO to a Salesforce IdP Production Org

If your B2C Commerce instance connects to a Salesforce production org, configure a login flow so the Merchant Agent can work. No Auth Provider setup is required.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

#### See Also

- [Configure the Salesforce Sign-On URL in Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_salesforce_sign_on_url.htm&release=264.0.0&type=5 "After you create an Auth Provider in the Salesforce IdP sandbox org, Salesforce generates a single sign-on URL. Add this URL to the identity synchronization setting in Business Manager. These instructions apply whether Account Manager or the Salesforce org is the IdP for B2C Commerce Merchant Agent access.")

## Configure a Login Flow in the Primary Salesforce Org

To synchronize a user's identity between B2C Commerce and the Salesforce org IdP, configure a login flow in the primary Salesforce org. When a user logs in to the Salesforce IdP org, this flow handles the synchronization.

1. Log in to the primary Salesforce org acting as the IdP.
2. Create the Login Flow invocable action.
    1. At the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/setup_icon_no_border.png) and select **Setup**.
    2. In the Quick Find box, enter and select **Apex Classes**.
    3. Click **New**.
    4. Copy this code and paste it into the Apex Class editor.
        
        ```
        /**
        * Invocable action for the login flow to synchronize the merchant's
        * identity between the Commerce Cloud and the Core Identity Provider.
        */
        public class CommerceIdentitySyncAction {
            @InvocableMethod(
            label='Sync Commerce Identity'
            description='Establishes the mapping between the logged-in core user and the ECOM user.'
            category='Identity'
            )
            
            public static List<ActionResult> execute() {
                List<ActionResult> results = new List<ActionResult>();
                ActionResult result = new ActionResult();
        
                try {
                    // Invoke the system identity synchronization logic
                    Auth.CommerceIdentitySynchronizationAction.UserSynchronizationResult syncStatus =
                    Auth.CommerceIdentitySynchronizationAction.establishUserSynchronization();
                    if (syncStatus != null) {
                        result.isSuccess = syncStatus.isSuccess;
                        result.errorMessage = syncStatus.errorMessage;
                    }
                } catch (Exception ex) {
                    // Catching any unexpected issues to prevent the Login Flow from breaking
                    result.isSuccess = false;
                    result.errorMessage = 'An unexpected error occurred during identity sync: ' + ex.getMessage();
                }
                results.add(result);
                return results;
            }
            
            /**
            * Captures the status of the synchronization for use in Flow decision elements.
            */
            public class ActionResult {
              @InvocableVariable(label='Is Success' description='True if the identity mapping was created successfully.')
              public Boolean isSuccess;
             
              @InvocableVariable(label='Error Message' description='The reason the synchronization failed, if applicable.')
              public String errorMessage;
            }
        }
        ```
    5. Click **Save**.
3. Create and assign the login flow in Salesforce IdP org.
    1. In the Quick Find box, enter Flows and then select **Flows** under Process Automation.
    2. Click **New Flow**.
    3. Under Screen Automations, click **View All Automations** and then click **Screen Flow**.
    4. Between **Screen Flow Start and End**, click the **+** button, and then select **Action**.
    5. Search for the action **Sync Commerce Identity**.
    6. Select the action and provide a **Label** and **API Name**.
    7. Click **Save**.
    8. Provide a label and API name for the flow, and save the flow.
    9. Click **Activate** and then exit Flow Builder.
4. In the Quick Find box, enter and select **Login Flows**.
5. Click **New**, and enter the field values in the table.
    
     
    | Field | Value |
    | --- | --- |
    | Type | Flow |
    | Flow | Select the flow that you created. |
    | User License | Salesforce |
    | Profile | Standard User |
6. Save your changes.