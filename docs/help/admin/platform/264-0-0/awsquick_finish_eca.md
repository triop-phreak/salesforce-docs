---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d836583d32e0fcfe86c7f78daf57227da8e926ce3851e58398992a284e300295
title: Finish Setting Up the External Client App for AWS Quick (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/awsquick_finish_eca.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.awsquick_finish_eca.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc120c458dcc5d21ad5b85acfec453713c9c0143356c06b355f44fa233bb0e25
description: Salesforce Go creates the AWS Quick Integration external client app, but you add your AWS Quick callback URL and turn on the client credentials flow. Then, give the consumer key and secret to the person who creates the connector in AWS Quick.
products:
  - Platform
release: "264"
---
# Finish Setting Up the External Client App for AWS Quick (Beta)

Salesforce Go creates the AWS Quick Integration external client app, but you add your AWS Quick callback URL and turn on the client credentials flow. Then, give the consumer key and secret to the person who creates the connector in AWS Quick.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires an AWS Quick Enterprise subscription</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1837e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1837e79 ">To finish setting up the external client app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1837e79 ">View all External Client Apps, view their settings, and edit
              their policies</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1837e79 ">To view the consumer key and secret:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1837e79 ">View External Client App Consumer Secrets in Metadata</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in AWS Quick is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you begin:

- Turn on Salesforce in AWS Quick (Beta) in Salesforce Go. See [Set Up Salesforce in AWS Quick (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_setup.htm&release=264.0.0&type=5 "Set up Salesforce in AWS Quick (Beta) so your users can work with Salesforce data and skills from inside AWS Quick.").
- Find the AWS Quick address for each AWS Region you use: the URL in your browser when you're logged in to AWS Quick in that region. See [Integrate external tools with AWS Quick Agents using Model Context Protocol (MCP)](https://aws.amazon.com/blogs/machine-learning/integrate-external-tools-with-amazon-quick-agents-using-model-context-protocol-mcp/).

1. From Setup, in the **Quick Find** box, enter External Client App Manager, and then select **External Client App Manager**.
    
    Or, in Salesforce Go, on the Finish Connecting Your External Client App step, click **Go to the ECA**.
2. Open the **AWS Quick Integration**.
3. Go to the **Settings** tab and click **Edit**. Under **OAuth Settings**, replace the placeholder callback URL with your callback URL. Put each callback URL on its own line.
    
    The OAuth scopes that AWS Quick requires are already selected for you. Leave them as they are.
    
    Go creates the external client app with a placeholder callback URL: `<your-quick-instance-url>/sn/oauthcallback`. Replace it with your AWS Quick address for your region, followed by `/sn/oauthcallback`. For example: https://us-east-1.quicksight.aws.amazon.com/sn/oauthcallback
    
    The callback URL must exactly match the Redirect URL that AWS Quick shows when you create the connector. If you're not sure, ask your AWS Quick admin to start creating the connector and send you the Redirect URL. See [Connect AWS Quick to Salesforce (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_connect.htm&release=264.0.0&type=5 "In AWS Quick, create the Salesforce connector with your org's external client app. Then choose how AWS Quick handles Salesforce write actions, and roll out the connector to your users.").
    
    If you use AWS Quick in more than one AWS Region, add a callback URL for each region.
4. Under **Flow Enablement**, select **Enable Client Credentials Flow** and confirm its enablement.
    
    Other flow enablement settings are already selected for you. Leave them as they are.
5. Under **Security**, check that these settings are selected.
    
    - **Require Proof Key for Code Exchange (PKCE)**
    - **Enable Refresh Token Rotation**
    - **Issue JSON Web Token (JWT)-based access tokens for named users**
6. Save your changes.
    
    Changes to the external client app can take up to 30 minutes to take effect. If users can't log in right after you save, wait and try again.
7. On the **Settings** tab, under **OAuth Settings**, click **Consumer Key and Secret**. Verify your identity, and then copy the consumer key and consumer secret.
8. Give the consumer key, the consumer secret, and your My Domain URL to the person who creates the connector in AWS Quick. Share the secret securely.

Next, your AWS Quick admin [connects AWS Quick to Salesforce](https://help.salesforce.com/s/articleView?id=platform.awsquick_connect.htm&release=264.0.0&type=5 "In AWS Quick, create the Salesforce connector with your org's external client app. Then choose how AWS Quick handles Salesforce write actions, and roll out the connector to your users.").