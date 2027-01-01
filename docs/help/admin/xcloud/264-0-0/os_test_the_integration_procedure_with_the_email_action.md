---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8d1e87ac36245257f0a442d45fa9d6aa11cdad79f16c08acc05a49007514d09
title: Test the Integration Procedure with the Email Action (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_the_integration_procedure_with_the_email_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_integration_procedure_with_the_email_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c6d91151e7372443cd93a1ccf06789e3ac09f65a251e5097126115b7262904f
description: For the managed package runtime, after you have created the Integration Procedure with the Email Action, your final task is to test it.
products:
  - Omnistudio
release: "264"
---
# Test the Integration Procedure with the Email Action (Managed Package)

For the managed package runtime, after you have created the Integration Procedure with the Email Action, your final task is to test it.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Preview tab and click **Add New Key/Value Pair**.
2. Specify contact as the **Key** and the Contact Id that you copied previously as the **Value**.
3. Click **Execute**. This sends the email.
4. Go back to the Contacts tab. Select the Contact to whom you sent the email to open their page.
    
    If the Contact record page includes an Activities component, you should see the email in the list of activities after you click **Refresh**. For example:
    
    ![An item in the Activities pane says, "You sent an email to Amy Smith".](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/activitiescomponent.png)
5. If the Contact record page doesn't include an Activities component, you can add one:
    
    1. If you're using Salesforce Classic, click **Switch to Lightning Experience**.
    2. Click the gear icon and select **Edit Page**.
    3. Drag an **Activities** component from the list on the left onto the page canvas.
    4. Click **Save**, then click **Back** to return to the Contact's page.
        
        The Activities component appears on the Contact's page and lists the email you sent.