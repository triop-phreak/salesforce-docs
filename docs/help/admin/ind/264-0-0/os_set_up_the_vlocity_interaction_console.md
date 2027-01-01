---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd7cec7e2a9d4f76f9ee8cfcb4876a00b3e9ab9a6a8c1981a116ee0b48149b79
title: Set Up the Vlocity Interaction Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_set_up_the_vlocity_interaction_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_set_up_the_vlocity_interaction_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81f1bbe668974cc707b8fc512934f8fabfc357da24fdc08b1bfd852335434f98
description: With the Interaction Console, display a 360-degree view of a customer, including the authorized transactions that a verified customer is allowed to complete. Create customer interactions from the Interaction Console with the Vlocity Interaction Launcher.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up the Vlocity Interaction Console

With the Interaction Console, display a 360-degree view of a customer, including the authorized transactions that a verified customer is allowed to complete. Create customer interactions from the Interaction Console with the Vlocity Interaction Launcher.

1. In your org, go to the Vlocity Cards tab by clicking the App Launcher, then clicking **Vlocity Cards** under **All Items**.
2. Click the drop-down list to the right of the Import and select **Install CustomerInteractionConsoleCards** or Install CustomerInteractionConsoleCards, depending on which one is in your org, to import the Vlocity Cards, Vlocity Actions, UI Templates, and UI Layout used with the Interaction Console. You can install both, if both are present.
3. Review the imported items and click **Next**. You are prompted that existing components will be overwritten.
4. Unselect any component that you do not want to overwrite, confirm the items that you do want to import, and click **Next**. If you find a component already in use that will be overwritten, and you want to keep using that version, select **Previous**, go back to the previous window, and deselect it.
5. Click **Next** to start the import.
    
    After import complete, activate the components by clicking **Activate Later** or **Activate Now** , then click **Done**.
6. Update the Account and Contact objects to display the **InteractionFieldList** by going to Setup > Object Manager, and click to open an Account or Contact object.
7. Click **Field Sets**, then click **InteractionFieldList**.
8. Confirm that there are fields available in the **In the Field Set** list.
9. Go to the Vlocity Actions tab and select the **ConsoleCard** action.
10. Depending on your Vlocity package type, do one of the following:
    
    - For ​Salesforce Industries Communications, Media, and Energy, add the following Target URL to create a static card layout:
        
        `/apex/vlocity_cmt__InteractionConsoleCards?id={0}&layout=Interaction_Assets`
    - For Vlocity Insurance , you can choose to set up a dynamic card layout that displays differently based on the Account type.