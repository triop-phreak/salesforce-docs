---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d03fbf462c20380f58d1e11023392047a450e7967efb1f2c6f55a803502ca82
title: Test the Integration Procedure with the Email Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_the_integration_procedure_with_the_email_action_52493.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_integration_procedure_with_the_email_action_52493.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3763ca1df95a0f6f8fbfd08cf154aa0435b25c0ac11d2c62a5930d0441126940
description: After you’ve created the Integration Procedure with the Email Action, your final task is to test it.
products:
  - Omnistudio
release: "264"
---
# Test the Integration Procedure with the Email Action

After you’ve created the Integration Procedure with the Email Action, your final task is to test it.

1. Go to the Preview tab.
2. Click **Edit as JSON**. If you’re using the designer on a managed package, click **Preview** and then click **Edit as JSON**.
3. In the Input Parameters panel, add contact as the key and the Contact Id that you copied previously as the value.
4. Click **Execute**. This step sends the email.
5. Go to the Contacts tab. Select the Contact to whom you sent the email to open their page.
    
    If the Contact record page includes an Activities component, click **Refresh** to see the email in the list of activities.
6. If the Contact record page doesn't include an Activities component, add a component:
    1. If you're using Salesforce Classic, click **Switch to Lightning Experience**.
    2. Click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/settings_60.png). If you’re using the designer on a managed package, click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/settings_60.png) and then click **Edit Page**.
    3. Add an Activities component:
        - To open the Elements panel, click **+**, select **Activities** , click ![Three dots](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/threedots_60.png), and select **Details**.
        - If you’re using the designer on a managed package, open the Available Components panel and drag **Activities** to the Structure panel.
    4. Click **Save**, then click **Back** to return to the Contact's page. The Activities component appears on the Contact's page and lists the email you sent.