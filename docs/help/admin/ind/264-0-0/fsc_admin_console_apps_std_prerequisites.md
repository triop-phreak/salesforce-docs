---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 286caa33fdc3046d00adf58c34bbe986ad372cb7497ab4d56b5c8a90578571f4
title: Set Up the Financial Services Cloud Standard Console Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_console_apps_std_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_console_apps_std_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a5d9c8eea1c3f0ce32d218203908b21425d00e59f5a8e93a48c6a20646df4f0
description: To set up and use the standard console apps for retail banking, commercial banking, and wealth management, complete these prerequisites.
products:
  - Financial Services
release: "264"
---
# Set Up the Financial Services Cloud Standard Console Apps

To set up and use the standard console apps for retail banking, commercial banking, and wealth management, complete these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>,&nbsp;<strong>Enterprise</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions</td></tr></tbody></table>

## Create Engagement Records

To create engagement records, configure computer-telephony integration (CTI) systems and Salesforce Voice for partner telephony. See [Salesforce Open CTI](https://help.salesforce.com/s/articleView?id=service.cloud_cti_api_overview.htm&type=5&language=en_US) and [Set Up Salesforce Voice with Partner Telephony](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup.htm&type=5&language=en_US).

## Enable Timeline

1. To use the Timeline component, from Setup, in the Quick Find box, enter Timeline Settings, and then select **Timeline**, and turn on Timeline Configuration.
    
    The console has a preconfigured Timeline component that shows the engagement interaction records for a client.
2. To create a custom timeline that shows other Financial Services Cloud object records, configure the Timeline component included with the relevant console app, and add the component to the relevant record page.

## Set Field-Level Security for Case Source Field

To manage and configure actions for the Case object for all the relevant profiles, set field-level security for the case source field.

1. From Setup, in the Quick Find box, enter Profiles, and select a user profile relevant to the commercial banking console app.
2. Go to the Field-Level Security section, locate Case, and click **View**.
3. Click **Edit**, and select **Edit Access** for the Case Source field name.

## Enable Interaction Summary

Turn on Interaction Summary so that users can capture and share interaction summaries.

1. From Setup, in the Quick Find box, enter Interaction Summary, and select **Interaction Summary Settings**.
2. Turn on Interaction Summary.

## Use Action Launcher Deployment

To enable the deployment of commercial banking related service processes on your console app, use the relevant action launcher deployment.

1. From Setup, in the Quick Find box, enter Action Launcher, and select **Action Launcher**.
2. From the Out-of-the-Box Deployments section, select the service processes related to your app, and click **Use Deployment**. For example, if you plan to use retail banking app, then select retail banking related service processes.

## Edit Account Lightning Record Page

To view a client’s financial information on the person account record page by using the prebuilt configured components, you must edit the account record page and save it.

1. [Enable person account](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US) in your org.
2. From the App Launcher, select **Retail Banking**.
3. To open an account record details page, click a record.
4. To view a client’s financial information on the person account record page, click **Edit Page** on the record details page, and then click **Save**.
5. Repeat these steps for the Account object in the commercial banking and wealth management console apps.