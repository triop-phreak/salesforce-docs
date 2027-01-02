---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2e9aba60092920336e895a3d495e2d04d9fad62f4b35da0fcf2d4bdeff350314
title: Salesforce Marketing Cloud Connector Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/composer-salesforce/ms_composer_salesforce_marketing_cloud_reference.md
canonical_url: https://docs.mulesoft.com/composer-salesforce/ms_composer_salesforce_marketing_cloud_reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 65ce78357839a07d7f6830ee91092c51b672271cd6a9218cdf206fe4956c534b
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
---
product: Composer for Salesforce
---

# Salesforce Marketing Cloud Connector Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Salesforce Marketing Cloud is a marketing platform that supports capabilities such as real-time
customer engagement, email and marketing automation, social media engagement, mobile (SMS) messaging
and push notifications, and customer marketing analytics.

To use the Salesforce Marketing Cloud Connector, you must first create an API Integration package
and set permissions for email and SMS communication.

## Create an API Integration Package and Set Permissions

To create a package and set the permissions:

1.  In Composer, click the gear icon in the upper right corner.  
    The **Setup** page appears.

2.  On the left navigation pane, under **Platform Tools**, click **Apps** > **Packaging** >
    **Installed Packages**.  
    The **Installed Packages** page appears.

3.  In the upper-right corner of the **Installed Packages** page, click **New**.  
    The **Package Details** window appears.

4.  In the **Package Details** window, complete the following fields:

    1.  **Name**: Enter a unique name for the new package.

    2.  **Description**: Enter a description of the package.

5.  Click **Save**.  
    The **Summary** page appears displaying the details of the new package.

6.  In the **Summary** page, click **Add Component**.  
    The **Add Component** window appears.

7.  In the **Add Component** window, select **API Integration** > **Server-to-Server**.  
    The **Set Server-to-Server** section appears.

8.  In the **Set Server-to-Server** section, under **Channels**, select the checkboxes next to the
    following:

    1.  In the **Email** column: **Read**, **Write**, **Send**

    2.  In the **SMS** column: **Read**, **Write**, **Send**

9.  Click **Save**.  
    The API Integration package is created and the permissions for email and SMS communication are
    set.

## Connections

To connect to a system, whether it is a source of data or the target where you are sending data, you
must create a connection with that system’s required credentials. You typically connect to different
systems within a flow and can reuse each connection every time you need to connect.

For more information on how to create an API integration in Installed Packages, refer to
[Server-to-Server Integrations with Client Credentials Grant Type](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/integration-s2s-client-credentials.html).

This system requires the following credential information for its connections:

Connection Display Name

Enter a connection name that will help you remember the details of this connection. You can reuse
connections multiple times in a single flow, and in more than one flow, and the credentials are
hidden after you create the connection. Therefore, it’s helpful to provide a name that easily
identifies this connection from others.

Only you can see the connection. Other users in your Composer app must create their own connections.

Client ID

Enter the Client ID from the Installed Package.

Client Secret

Enter the Client Secret from the Installed Package.

Authentication URI

Enter the Authentication Base URI from the Installed Package.

Scopes

(Optional) Enter the scopes MuleSoft Composer should have access to. This is helpful if your package
has access to a larger number of scopes than are needed here. Minimum scope required: offline,
email\_send, sms\_send, list\_and\_subscribers\_read

## Actions

After you connect to a system and define the trigger or configure a scheduler, you define the
actions that the flow performs. For example, you can copy a record between different systems, such
as Workday and Salesforce. The actions you can perform depend on which system you are connected to.

This system provides the following actions:

Send email

Sends an email to the customer using a specific template. Provide a value for the following fields:

- Email Definition

- Contact Key

- Email

Send SMS

Sends an SMS to the customer using a specific template. Provide a value for the following fields:

- SMS Definition

- Contact Key

- Recipient’s Phone Number

## Custom Fields

Custom fields are not supported. Using MuleSoft Composer, you can access standard field values for
actions and triggers that you set in the Salesforce Marketing Cloud record.

## See Also

- [Mulesoft Composer for Salesforce: Overview](https://docs.mulesoft.com/composer-salesforce/ms_composer_overview)

- [MuleSoft Composer for Salesforce: Getting Started](https://docs.mulesoft.com/composer-salesforce/ms_composer_prerequisites)

- [Composer Connector Reference](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference)

- [Knowledge Articles](https://help.salesforce.com/s/)
