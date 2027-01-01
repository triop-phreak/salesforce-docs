---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c966e02b6d83aaa77897baadbba5850325126b44f0b34afb31616f4ec36a7528
title: Creating an Auto Number Field and Configuring a Workflow Rule (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_creating_an_auto_number_field_and_configuring_a_workflow_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_creating_an_auto_number_field_and_configuring_a_workflow_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb2b91acc87423d2308f4383263dab7a55b57a2949e4df9d62604077907889e8
description: For the managed package runtime, create an Auto Number field and Configure a Workflow Rule to populate the field.
products:
  - Omnistudio
release: "264"
---
# Creating an Auto Number Field and Configuring a Workflow Rule (Managed Package)

For the managed package runtime, create an Auto Number field and Configure a Workflow Rule to populate the field.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From Setup, click **Create**, and then click **Objects**, and then click **Application**.
2. Scroll down to the Custom Fields & Relationships section and click **New**.
3. Select **Auto Number** and click **Next**.
4. In the **Field Label** field, enter the name of the field.
5. In the **Display Format** field, enter the new display format. Click **What Is This?** for more information on display formats.
6. Enter a starting number and click **Next**.
7. Set the field-level security by setting the field to Visible for profiles that should see the field.
8. Click **Next**.
9. Click **Save**.
10. Return to Setup and click **Create**, and then click **Workflow & Approvals**, and then click **Workflow Rules**.
11. Click **New Rule**.
12. Select **Application** and click **Next**.
13. In the **Rule Name** field, enter a name.
14. In the Rule Criteria section, enter NS\_ApplicationReferenceNumber\_\_c = '', where **NS** is the Vlocity namespace in your org.
15. Click **Save & Next**.
16. On the following page, click **Add Workflow Action** and then click **New Field Update**.
17. In the **Name** field, enter a name for the update.
18. In the **Field to Update** field , select **Application Reference Number**.
19. Click **Re-evaluate Workflow Rules after Field Change**.
20. Click **Use a formula to set the new value**.
21. Click **Show Formula Editor**.
22. Click **Insert Field** and select the Auto Number field you created.
23. Click **Save**.
24. Click **Done**.
25. Click **Activate**.