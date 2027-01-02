---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c6270f8f280efa7a7a52aa0d8c343d8b19c16cc61714e7e8772790b4098b940
title: "Outbound Private Connection Setup: Tableau Cloud"
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/private_connect_setup_tableau_cloud.md
canonical_url: https://help.tableau.com/current/online/en-gb/private_connect_setup_tableau_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66b4397761315fb09031bec5de4e1c5de1a61021db94fb1375a3e87b407e96d4
description: Create, assign, edit, and delete private connections in Tableau Cloud Manager.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connection Setup: Tableau Cloud

Cloud administrators create, edit and delete private connections in Tableau Cloud Manager (TCM). They also assign private connections to sites and can provide connection information to creators and the groups that support them.

## Prerequisites

- **The AWS endpoint service and AWS-hosted data provider is set up.** For information on setting up AWS and the AWS-hosted data provider, see the topics for [Outbound Private Connection Setup: AWS](https://help.tableau.com/current/online/en-gb/private_connect_setup_aws.htm).
- **You're a cloud administrator**, able to use Tableau Cloud Manager (TCM).
- **You see the Private Connect tab in TCM Settings.** The Private Connect tab shows when you have Tableau Cloud with an Enterprise or Tableau+ licence edition and when you have at least one Private Connect endpoint add-on licence.
- **TCM shows available private connection capacity.** Above the table of private connections, the capacity is represented as X/Y, where X is the current number of private connections and Y is the maximum number. If there's no available capacity, delete a private connection or talk to your Tableau account manager about more capacity.
- **You know the AWS endpoint service name.** The endpoint service name begins with ‘com.amazonaws.vpce’, and looks something like this: `com.amazonaws.vpce.us-west-1.vpce-svc-0123456789abcdef0`. You may be able to get the endpoint service name, or you may need to rely on a third party to get it for you. It depends on the data provider. For more information, see the topics under [Outbound Private Connection Setup: AWS](https://help.tableau.com/current/online/en-gb/private_connect_setup_aws.htm).
- **You are aware of allowances or requirements around connecting with a custom address.** For more information, see the topics under [Outbound Private Connection Setup: AWS](https://help.tableau.com/current/online/en-gb/private_connect_setup_aws.htm).

### Create a Private Connection

1. Log in to Tableau Cloud Manager (TCM).
2. Go to Settings.
3. Select the Private Connect tab.
4. Select Create.

In the Create Private Connection dialog:

1. Enter a Name. Cloud administrators and site administrators can see the private connection name. It has no functional effect on the private connection but can help administrators distinguish this private connection from others.
2. Optionally, enter a Description. Cloud administrators and site administrators can see the private connection description. It has no functional effect on the private connection, but can help administrators distinguish one private connection from another.
3. Select a Region. Select the region for your Tableau Cloud site. The region also matches the IAM ARN that's allowed as a principal on the AWS endpoint service. For private connections to Athena, Heroku Postgres or Teradata Vantage Cloud, your Tableau Cloud site and AWS-hosted data provider must be in the same AWS region. For a table that includes Tableau Cloud pods and associated regions, see [IP Addresses for Tableau Cloud](https://help.tableau.com/current/online/en-gb/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. Enter the Endpoint Service Name from AWS. The endpoint service name begins with ‘com.amazonaws.vpce’.
5. If required or allowed by the endpoint service, enter the endpoint service's Custom Address. The group that administers the AWS endpoint service can help determine whether you need or have the option for a custom address in this field.
6. Select Create to create the private connection.

![The Create Private Connection dialog](/tableau/current/en-gb/online/en-gb/Img/private_connect_create_private_connection.png)

The new private connection is added to the table of private connections, and begins in the Allocating state.

## Private Connection Status

Select Sync in the private connection's Actions menu (...) to check for updates in the private connection's status.

<table class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><strong>Status</strong></td><td><strong>Description</strong></td><td><strong>Next Steps</strong></td></tr><tr><td>Allocating</td><td>The private connection is being provisioned. This is a pending state that concludes with either success or failure.</td><td>Select <span class="uicontrol">Sync</span> in the <span class="uicontrol">Actions</span> menu (...) to check for an updated status every few minutes until the status changes. If the status never changes from Allocating, check to make sure your Tableau Cloud site and the endpoint service are in the same AWS area.</td></tr><tr><td>PendingAcceptance</td><td>Provisioning is waiting because the private connection needs to be accepted by the endpoint service in AWS.</td><td>Accept the connection in AWS. Optionally configure the endpoint service in AWS so that it doesn't require acceptance.</td></tr><tr><td>RejectedRemotely</td><td>The private connection was rejected by the endpoint service in AWS. This is an error state.</td><td>Make sure that the endpoint service is configured to allow connections from Tableau Cloud. Verify the IAM ARN is an allowed principal on the AWS endpoint service.</td></tr><tr><td>Ready</td><td>Provisioning is complete and the private connection can be assigned to sites.</td><td>Select <span class="uicontrol">Assign to Sites</span> in the <span class="uicontrol">Actions</span> menu (...) to assign the private connection to sites. After a private connection has been assigned to a site, site administrators can see it in the site settings <span class="uicontrol">Private Connect</span> tab, and creators can use it to create content.</td></tr><tr><td>Inactive</td><td>The private connection is configured but inactive. After 30 days of being Inactive, the private connection is deleted.</td><td>Delete the private connection if it’s not being used, or resolve the reason it’s Inactive.</td></tr></tbody></table>

![A cloud administrator's table of private connections](/tableau/current/en-gb/online/en-gb/Img/private_connect_cloud_admin_private_connection_table.png)

## Assign a Private Connection to Sites

After a private connection’s status is Ready, it can be assigned to sites. After a private connection has been assigned to a site, site administrators can see it in the site settings Private Connect tab, and creators can use it to create workbooks and data sources. Data traffic that uses a private connection never traverses the public internet.

To assign a private connection to sites:

1. Find the private connection in the list of private connections.
2. Select Assign to Sites in the Actions menu (...).
3. Select or deselect sites to change the private connection assignment. You can search for sites using the search bar, or tick the box in the table heading to select or deselect all sites. The number in the Save Assignment button indicates the total number of sites that the private connection will be assigned to.
4. Select Save Assignment.

## Edit the Private Connection Description

To edit the description of a private connection:

1. Find the private connection in the list of private connections.
2. Select Edit Description in the Actions menu (...).
3. Edit the description.
4. Select Save.

The description has no functional effect on the private connection but can help administrators distinguish one private connection from another.

## Delete a Private Connection

To delete a private connection:

1. Find the private connection in the list of private connections.
2. Select Delete in the Actions menu (...).
3. Select Delete in the **Delete Private Connection** dialog.

You can't undo a deletion. After the private connection has been deleted, workbooks and data sources that use the private connection won't work. Furthermore, because every private connection is assigned a unique connection address at creation time, recreating the private connection won't resolve broken workbooks and data sources. If, however, both the deleted private connection and the recreated private connection use a custom address, and those addresses are the same, the workbooks and data sources will continue to work after private connection deletion and recreation.