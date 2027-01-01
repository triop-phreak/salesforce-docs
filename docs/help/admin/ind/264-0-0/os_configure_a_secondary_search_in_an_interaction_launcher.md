---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 154f49d21dafd4a69719c858bb9f68f99cd4f2b8bee0676e4df466f9909eb2e9
title: Configure a Secondary Search in an Interaction Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_configure_a_secondary_search_in_an_interaction_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_configure_a_secondary_search_in_an_interaction_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f66a5ad89ce958bc06339bce5e5bd6f4fc00fe31cdf6e74844e6650ddd65eca
description: Configure the Vlocity Interaction Launcher to perform secondary searches determined by an initial search. Enable the initial search widget to continue searching after verification and then specify the name of the initial search in the secondary search widget.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure a Secondary Search in an Interaction Launcher

Configure the Vlocity Interaction Launcher to perform secondary searches determined by an initial search. Enable the initial search widget to continue searching after verification and then specify the name of the initial search in the secondary search widget.

![Interaction Launcher Initial Search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_launcher_initial_search.png)

![Interaction Launcher Secondary Search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_launcher_secondary_search.png)

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)

example

Example

Before assisting a customer who needs to update information on their account, a customer service representative must find the Account name, then a search by unique information such as Tax ID.

The initial search widget, called Account Name, does a search for an Account name and returns records that match the name. If the representative finds the account, the representative then launches the second search widget, called Account Information.

1. Go to the Vlocity Interaction Launcher tab in your org and click to open an initial search widget to use as the widget that precedes the secondary search widget. Such as in the example on this page, if your secondary widget is Account Information, open the Account Name widget.
2. To indicate that this widget has a secondary search, select the **Continue Search**.
    
    ![Interaction Launcher Continue Search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/continuesearch.png)
3. Go to the Vlocity Interaction Launcher tab and open the widget that follows your initial search from Step 1 and 2. Such as in the example on this page, if your initial search widget is Account Name, open the Account Information widget.
4. In the **Previous Search Widget Name** field, enter the name of the initial search widget.
5. To provide the context for the secondary search, enter its ContextId in the **Previous Search Context Id Field**. For example, enter %NS%\_\_AccountId\_\_c if your previous search widget's object is an Account, such as in the Example on this page.