---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0d3779b6a655ac630402b326ebe17d5835b8cf0fea9b4e4fd2db5bb9d3fb94b
title: Optimize Setup with the Service Setup Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_lex_service_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_lex_service_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 251bd86d9c1a88a424027916ef482d70bf4b85b1f3dde5e9da6dfd13ffeb24a4
description: Service Cloud is a powerful, customizable customer service tool. Use the Service Setup Assistant to create a work-ready service app for your team.
products:
  - Service Cloud
release: "264"
---
# Optimize Setup with the Service Setup Assistant

Service Cloud is a powerful, customizable customer service tool. Use the Service Setup Assistant to create a work-ready service app for your team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159357e58">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159357e58 "> To run the Service Setup Assistant: </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159357e58 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important The Service Setup Assistant and Service Setup app aren't available in orgs created in Spring '26 or later. Instead, you can set up service features in Salesforce Go. Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

## How It Works

You—the fearless admin—head to the Service Setup Assistant page in Setup. Enter your main support email address and add service reps, and the Assistant creates your Service app. If you have licenses for Omni-Channel, Messaging, or Knowledge, the Assistant can also set up these key features for you.

![Set up Service in minutes with the Service Setup Assistant.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/basics/console_lex_service_setup_assistant.png)

When the Assistant wraps up its setup, your new, fully configured Service app is available for you and your team in the App Launcher.

After you turn it on, the Assistant can’t be turned off, but you can customize its features to your company’s processes later. Turning on the Assistant doesn’t cause issues with your other apps.

## Sounds Neat, What’s Included?

Our favorite, quick-win service tools! As part of creating your Service app, the Service Setup Assistant sets up queues, macros, and flows to streamline your workflows, optimizes high-use page layouts, sets up quick text responses and case email notifications, and more. For a full list of the tasks that the Assistant completes for you, see [Features Included in the Service Setup Assistant](https://help.salesforce.com/s/articleView?id=service.console_lex_update_service_setup_assistant.htm&release=264.0.0&type=5 "The Service Setup Assistant walks you through essential setup tasks to get Service Cloud up and running. After a few clicks, your team can start using key service features that are configured with optimal settings and layouts.").

## Let’s Do This

1. From Setup, in the Quick Find box, enter Service Setup Assistant, and click **Service Setup Assistant**.
2. Click the toggle to **On**.
3. The status changes to In Progress. To get the latest status, click **Check Status**.
4. When the status changes to Ready, click **Get Started**.
5. Enter your main support email address. To create a secure email address, click **Generate Address**, which you can add to your email’s forwarding service. After you add that email, any email sent to that address generates a case in Salesforce.
6. Click **Add Users**, and enter the email address of any service reps and supervisors on your team. Assign each user a profile (Service Admin or Service Agent), feature licenses, and queues.
7. Click **Complete**.

Your new, fully configured Lightning Service Console app is available for you and your team in the App Launcher. Just look for the Service Console app containing your business name.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip To try out the Service Setup Assistant in a sandbox, turn it on in the sandbox and then start over in production when you’re ready. If you already turned it on in production, create a full sandbox copy for testing. Service Setup Assistant isn't available in scratch orgs.

## Explore Other Resources

After the Service Setup Assistant creates your Service app, check out helpful resources on the Service Setup page. In the header, click the gear icon and select **Service Setup**.

![Service Setup option in Lightning menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/console_nav_to_lex_ss.png)

**Monitor Your Service Metrics**: See how your email and social channels are doing, analyze call center spikes, and view up-to-the-minute caseload stats.

**Get Setup Recommendations**: See recommended setup flows, content, and tips to acquaint yourself with Service features. The guided setup flows walk you through tasks like integrating with Twitter and Facebook or importing your business data. Some of these tasks may already be set up for you by the Service Setup Assistant.

- **[Features Included in the Service Setup Assistant](https://help.salesforce.com/s/articleView?id=service.console_lex_update_service_setup_assistant.htm&release=264.0.0&type=5)**  
    The Service Setup Assistant walks you through essential setup tasks to get Service Cloud up and running. After a few clicks, your team can start using key service features that are configured with optimal settings and layouts.