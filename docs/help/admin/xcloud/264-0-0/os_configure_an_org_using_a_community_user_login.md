---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03c9b0b5fa712194637d6eeb322142ef5b4418041f2fe21ea869ea0b0459ec1b
title: Configure an Org Using a Community User Login (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_an_org_using_a_community_user_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_org_using_a_community_user_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9226a7c9d747a1d6976a7b265b404449fd2d6b14b6f1a6ab58be5276a39e78de
description: For the managed package runtime, when you configure an org for running Test Procedures, you can specify a Salesforce Community and authenticate as a Community user. This is especially useful for running Test Procedures in which user access affects the results.
products:
  - Omnistudio
release: "264"
---
# Configure an Org Using a Community User Login (Managed Package)

For the managed package runtime, when you configure an org for running Test Procedures, you can specify a Salesforce Community and authenticate as a Community user. This is especially useful for running Test Procedures in which user access affects the results.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

You must set up the Community user to have access to all Integration Procedure related objects, the [Tracking Service](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_tracking_service.htm&release=264.0.0&type=5 "For the managed package runtime, the Tracking Service in Omnistudio for Managed Packages is an event-tracking service that captures details of actions that users perform. You can use the service to track any type of event. For example, you can track the time it takes to complete the steps in an Omniscript to identify process improvements."), and the Apex class ProcedureTestFramework.

Before You Begin

For assistance with these tasks, see [Set Up and Manage Salesforce Communities](https://help.salesforce.com/articleView?id=networks_overview.htm&amp;type=5&language=en_US).

1. Set up a Salesforce Community.
2. Create a Community user with the required Permission Sets.
3. Know the username and password for this user.

1. In the org, go to Setup.
2. In Setup, in the Quick Find box, type communities, then select **All Communities**.
3. Copy the **URL** of the Community you want to use.
4. In IDX Workbench, select **New Environment** from the Source, Target, or Test User drop-down list.
5. Specify the **Name** of the user or another descriptive name.
6. Click the **+** to the right of the **Organization Type** field.
7. Paste the URL of the Community into the **Enter a new Login URL** field.
8. Click **Log in using OAuth**. The Salesforce login window appears. Log in to the org using the user's username and password.
    
    If the Allow Access window appears, click **Allow**.