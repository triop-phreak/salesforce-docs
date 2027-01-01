---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 844d8db81e43c87fe87396a8a67ec76957400dd295ea300ae272387f6aa5309d
title: Integrate Voice Connectors with Einstein Conversation Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eci_connector_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eci_connector_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9e1856d1cc2e51867f30f6b73be9c53fb153b044fa7674c52d8b387f9b876cd
description: If your sales or service teams are using Dialpad, RingCentral, Aircall, or Amazon Connect, you can connect their customer conversations with Einstein Conversation Insights (ECI) to get transcripts, insights, next steps, and more ECI features.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Integrate Voice Connectors with Einstein Conversation Insights

If your sales or service teams are using Dialpad, RingCentral, Aircall, or Amazon Connect, you can connect their customer conversations with Einstein Conversation Insights (ECI) to get transcripts, insights, next steps, and more ECI features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

Amazon Connect when used with Salesforce Voice with Amazon Connect is supported separately. Use the process here to integrate Amazon Support with ECI without Service Cloud Voice.

Follow these tasks to integrate supported voice providers with Einstein Conversation Insights. The tasks and guidelines outlined here apply to all providers. Each provider also includes unique configuration steps, which are described in separate guides for each provider.

This video describes how to integrate voice connectors with the Voice Connector app.

View this [video](https://play.vidyard.com/q4h7eLGFhzsdfDZtXdNveW) in a separate tab.

- **[Prepare to Set Up Voice Connectors](https://help.salesforce.com/s/articleView?id=sales.eci_connector_considerations.htm&release=264.0.0&type=5)**  
    Consider the requirements before setting up voice connectors.
- **[Install the Voice Connector App](https://help.salesforce.com/s/articleView?id=sales.eci_connector_install_package.htm&release=264.0.0&type=5)**  
    Download the Voice Connector package from AppExchange or the provided link and install the app.
- **[Launch the Voice Connector App](https://help.salesforce.com/s/articleView?id=sales.eci_connector_launch.htm&release=264.0.0&type=5)**  
    Open the Voice Connector app from the App Launcher and select the provider you want to connect.
- **[Configure the Voice Connector](https://help.salesforce.com/s/articleView?id=sales.eci_connector_configure.htm&release=264.0.0&type=5)**  
    Go through the configuration steps described in the linked documents for each connector. These steps are the bulk of the work required for connecting the voice provider.
- **[Assign an Integration User](https://help.salesforce.com/s/articleView?id=sales.eci_connector_integration_user.htm&release=264.0.0&type=5)**  
    Assign the integration user for the voice connector app. The signed-in user is assigned as the integration user, so consider creating a separate user dedicated to third-party integrations with Einstein Conversation Insights.
- **[Manage Excluded Numbers for Voice Connectors](https://help.salesforce.com/s/articleView?id=sales.eci_connector_manage_excluded.htm&release=264.0.0&type=5)**  
    Voice calls aren't processed if any meeting attendee is on the excluded number list. Add numbers related to calls that you don’t want processed. This step is optional.
- **[Enable Voice Connector Integration](https://help.salesforce.com/s/articleView?id=sales.eci_connector_enable.htm&release=264.0.0&type=5)**  
    Turn on the integration as the final step. The activation step order differs slightly depending on whether you want to automatically process calls from the past week.
- **[Enable Variable Phone Number Support for ECI Voice Connectors](https://help.salesforce.com/s/articleView?id=sales.eci_connector_variable_phone_number.htm&release=264.0.0&type=5)**  
    To use variable phone number support for ECI Voice Connectors, make sure that the relevant user identifier fields are visible on the User object and these fields are added to the user layout.
- **[Guidelines for Starting to Use Voice Connectors](https://help.salesforce.com/s/articleView?id=sales.eci_connector_start.htm&release=264.0.0&type=5)**  
    Make sure sales and service teams record calls to start using Einstein Conversation Insights. We recommend testing a call to make sure everything’s set up correctly.
- **[Troubleshooting Voice Connector Issues](https://help.salesforce.com/s/articleView?id=sales.eci_connector_fix.htm&release=264.0.0&type=5)**  
    Check common issues as you troubleshoot voice connector issues.
- **[Disable Voice Connector Integration](https://help.salesforce.com/s/articleView?id=sales.eci_connector_disable.htm&release=264.0.0&type=5)**  
    Turn off the integration if you don’t want to give Einstein Conversation Insights access to the voice connector. Make sure you also stop the scheduled jobs related to the connector.