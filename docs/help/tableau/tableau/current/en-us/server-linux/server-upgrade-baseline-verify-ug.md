---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5c8344309b45ff9f70677156a7edcd53d1ee60967b5aa13e3022159439787ac
title: Verify Tableau Server Upgrade
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/server-upgrade-baseline-verify-ug.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/server-upgrade-baseline-verify-ug.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4ed7836b68ffbeb0e9f19234a800dc516505a0c95b9457c8e1292c487baf5c0
description: Verify that a Tableau Server upgrade was successful.
---
[Skip to main content](#main-content)

# Verify Tableau Server Upgrade

Work through the sections of this topic to verify if server upgrade was successful.

## Verify Tableau Service processes

Start your verification process by signing into TSM with the command line and verifying the status of Tableau Server processes.

1. Open a command prompt with an account that is a member of the `tsmadmin` group.
    
    For more information on using the tsm command line, see [Using the tsm CLI](https://help.tableau.com/current/server-linux/en-us/tsm.htm#Using).
2. Run the following command to view the status of all the Tableau Server processes: `tsm status -v.`

**What if I get an access denied error when I attempt to run TSM commands?**

The account that you use to configure the rest of the installation must be a member of the `tsmadmin` group that was created during initialization. To view the user accounts in the `tsmadmin` group, run the following command:

`grep tsmadmin /etc/group`

If the user account is not in the group, run the following command to add the user to the `tsmadmin` group:

`sudo usermod -G tsmadmin -a <username>`

## Verify TSM global settings

As part of the preparation for upgrade, you should have taken screen shots of the TSM web UI settings. [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server-linux/en-us/sign_in_tsm.htm) and compare the settings with the screen shots.

## Enable subscriptions and scheduling

1. [Sign in to the Tableau Server Admin Area](https://help.tableau.com/current/server-linux/en-us/sign_in_server_admin.htm) as the Tableau Server administrator.
2. Go to the server-wide Schedules page:
    
    - On a Tableau Server where only a single (Default) site exists, click Schedules in the left pane.
    - On a Tableau Server with more than one site, click Manage all sites in the drop-down menu on the top of the left pane, and then click Schedules.
3. On the Schedules page, click Select All.
4. On the Actions menu, select Enable, and then click Enable in the resulting prompt.

## Verify user access

With a user account, sign in to Tableau Server with Tableau Desktop and a browser.

If Tableau Server is available from outside your organization, verify connectivity from the internet.

If your organization supports mobile connectivity to Tableau Server, sign in to server with a mobile device.

## View published workbooks

With a user account, sign in to Tableau Server and browse published workbooks. Open workbooks to view them in a browser

## Verify publishing workbooks and data sources

Using an account with a Creator license, verify web authoring functionality to connect to data, and to create and publish workbooks and data sources:

- [Connect to Data on the Web](https://help.tableau.com/current/pro/desktop/en-us/creator_connect.htm)
- [Publish a Data Source on the Web](https://help.tableau.com/current/pro/desktop/en-us/publish_datasource_on_web.htm)
- [Upload Workbooks to a Tableau Site](https://help.tableau.com/current/pro/desktop/en-us/upload.htm)

## Verify Tableau Prep Builder

If your organization is running Tableau Prep Builder, verify that you can connect to data, open a flow, and other Prep tasks. See [Tableau Prep: Connect to Data](https://help.tableau.com/current/prep/en-us/prep_connect.htm).

## Verify count of Tableau objects

As part of upgrade preparation, you should have noted how many projects, workbooks, views, data sources, users, and groups are in your deployment. Verify that all objects still appear.

[Sign in to the Tableau Server Admin Area](https://help.tableau.com/current/server-linux/en-us/sign_in_server_admin.htm) as the Tableau Server administrator.

- Verify count of projects, workbooks, views, data sources
- Verify count of users and groups

## Verify API functionality

If your organization has deployed or developed content with Tableau APIs, verify that these are operational.

### REST API

Verify REST API access and authentication by running the sample cURL from [Get Started Tutorial: Introduction and Set Up](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_get_started_tutorial_intro.htm):

`curl "https://MY-SERVER/api/3.8/auth/signin" -X POST -d @signin.xml`

Content of signin.xml:

<tsRequest>
  <personalAccessTokenName="MY\_PAT\_NAME" 
	<credentials name="username" password="password" >
	 <site contentUrl="MarketingSite" />
  </credentials>
</tsRequest>

Example response:

<tsResponse version-and-namespace-settings>
  <credentials token="12ab34cd56ef78ab90cd12ef34ab56cd">
	<site id="9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d"
	contentUrl="MarketingSite"/>
  </credentials>
</tsResponse>

### Compatibility testing

For other developed features, perform compatibility testing to verify that the upgraded version of Tableau Server operates as expected with your existing solutions:

- Dashboard Extensions
- JavaScript API for embedded Tableau
- Connectors (Web Data Connector, Tacos)

Go to [Post Upgrade Cleanup](https://help.tableau.com/current/server-linux/en-us/server-upgrade-baseline-post-ug-cleanup.htm).