---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28adbc0f678cbb7ccc7a9081ea5673c63e1e35a63bd7b2b2c76b1b7740620bc1
title: Add the Order on Behalf Of Flow to an Object Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_add_oobo_flow_object_page_oobo.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_add_oobo_flow_object_page_oobo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f251e54341616e53ef01665d7f1e0e9b6ea88b7a9260dfbb19eb35c2701cfe96
description: Give users easy access to the Order on Behalf Of flow by adding it to the Actions & Recommendations component on a Lightning page for an object. Because all orders are associated with an account, add the flow to the Actions and Recommendations component on the account page.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Add the Order on Behalf Of Flow to an Object Page

Give users easy access to the Order on Behalf Of flow by adding it to the Actions & Recommendations component on a Lightning page for an object. Because all orders are associated with an account, add the flow to the Actions and Recommendations component on the account page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Previous step: [Activate the Order on Behalf Of Flow Template](https://help.salesforce.com/s/articleView?id=commerce.om_activate_oobo_flow.htm&release=264.0.0&type=5 "The Order on Behalf Of flow lets a customer service representative use OOBO or Order Entry to create an order on behalf of a customer. To use the flow, copy and activate the flow template, and then customize the flow as needed.")

See all steps in [Order on Behalf Of Setup](https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_setup_oobo.htm&release=264.0.0&type=5 "After you’ve installed and configured either an Order Management or B2B Commerce org or B2C Commerce instance, there are some Order on Behalf Of (OOBO) specific steps to take. Many of these tasks are the same whether you’re using Order Entry or OOBO. However, there are a few steps that are specific to the individual products. Complete the steps for your product and organization.").

1. From Setup, in the Quick Find box, search for and select **Actions & Recommendations**.
2. Click **New Deployment**, and then click **Next**.
3. Name the deployment, select **Flows and quick actions**, deselect **Recommendations**, and click **Next**.
4. In the Available Objects list, move the objects that you want to add the flow to, such as Account, to the Selected Objects list, and click **Next**.
5. On the Default tab, in the All Actions list, drag your Order on Behalf Of flow to the Top Pinned section.
6. Select your Order on Behalf Of flow, and click **Unmark Removable**.
7. Click **Next**, and then click **Save**.
8. Open the record page for an object that you added the flow to, such as Account.
9. From the Setup menu, select **Edit Page**.
10. Select the **Actions & Recommendations** component in the preview layout.
11. For Actions & Recommendations Deployment, select the deployment that you created, and click **Save**.
12. In the window that appears, click **Activate**, and then click **Save**.
13. Click **Activation**.
14. Assign the page as the org default.
15. Select **Desktop** for form factor.
16. Click **Save**.

Next step: [Add Country and State Picklists](https://help.salesforce.com/s/articleView?id=commerce.om_add_country_state_picklists_oobo.htm&release=264.0.0&type=5 "To let customer service representatives (CSR) select state and country codes for an address from a dropdown menu, enable state and country picklists. If you don’t enable picklists, the CSR must enter the state and country code into the address, which can introduce errors.")

#### See Also

- [Order on Behalf Of Setup](https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_setup_oobo.htm&release=264.0.0&type=5 "After you’ve installed and configured either an Order Management or B2B Commerce org or B2C Commerce instance, there are some Order on Behalf Of (OOBO) specific steps to take. Many of these tasks are the same whether you’re using Order Entry or OOBO. However, there are a few steps that are specific to the individual products. Complete the steps for your product and organization.")
- [Video: Order on Behalf Of Setup](https://www.youtube.com/playlist?list=PLFNbZmUNjID6fmv7KZypuUcS32g2Tseu2)