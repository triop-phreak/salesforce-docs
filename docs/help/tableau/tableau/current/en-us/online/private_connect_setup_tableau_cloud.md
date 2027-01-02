---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9750d778f13b7d61ce3e11e9c4e994d1a9bd39364569c983b824cf26bb0c8c1a
title: "Outbound Private Connection Set Up: Tableau Cloud"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/private_connect_setup_tableau_cloud.md
canonical_url: https://help.tableau.com/current/online/en-us/private_connect_setup_tableau_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 332dd096ccb730bc0c3a9bba23fa000cf8672d16f14999f86cc21f274a174bfe
description: Create, assign, edit, and delete private connections in Tableau Cloud Manager.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connection Set Up: Tableau Cloud

Cloud administrators create, edit, and delete private connections in Tableau Cloud Manager (TCM). They also assign private connections to sites, and can provide connection information to creators and the groups that support them.

## Prerequisites

- **You're a cloud administrator**, able to use Tableau Cloud Manager (TCM).
- **You see the Private Connect tab in TCM Settings.** The Private Connect tab shows when you have Tableau Cloud with the Tableau Enterprise edition, the Tableau Cloud+ edition, or the Tableau+ Bundle, and your site is licensed for Private Connect.
- **TCM shows available private connection capacity.** Above the table of private connections, the capacity is represented as X/Y, where X is current number of private connections, and Y is the maximum number. If there's no available capacity, delete a private connection or talk to your Tableau account manager about more capacity.
- **For AWS**
    - **The data provider is set up.** The AWS endpoint service and AWS-hosted data provider are set up. For information, see the topics for [Outbound Private Connection Set Up: AWS](https://help.tableau.com/current/online/en-us/private_connect_setup_aws.htm).
    - **You know the AWS endpoint service name.** The endpoint service name begins with "com.amazonaws.vpce", and looks something like this: `com.amazonaws.vpce.us-west-1.vpce-svc-0123456789abcdef0`. You may be able to get the endpoint service name, or you may need to rely on a third party to get it for you. It depends on the data provider. For more information, see the topics under [Outbound Private Connection Set Up: AWS](https://help.tableau.com/current/online/en-us/private_connect_setup_aws.htm).
    - **You are aware of allowances or requirements around connecting with a custom address.** For more information, see the topics under [Outbound Private Connection Set Up: AWS](https://help.tableau.com/current/online/en-us/private_connect_setup_aws.htm).
- **For Azure**
    - **The data provider is set up.** You have the values your data provider requires. For information, see the topics for [Outbound Private Connection Set Up: Azure](https://help.tableau.com/current/online/en-us/private_connect_setup_azure.htm).

### Create a private connection

#### For AWS

1. Log in to Tableau Cloud Manager (TCM).
2. Go to Settings.
3. Select the Private Connect tab.
4. Under Outbound Connections, select Create.
5. In the Create Outbound Private Connection dialog, for Cloud Provider, select AWS, then select Next.
6. Enter a Name. Cloud administrators and site administrators can see the private connection name. It has no functional effect on the private connection, but can help administrators distinguish this private connection from others.
7. Optionally, enter a Description. Cloud administrators and site administrators can see the private connection description. It has no functional effect on the private connection, but can help administrators distinguish one private connection from another.
8. Select a Region. Select the region for your Tableau Cloud site. The region also matches the IAM ARN that's allowed as a principal on the AWS endpoint service. For private connections to Athena, Heroku Postgres, or Teradata Vantage Cloud, your Tableau Cloud site and AWS-hosted data provider must be in the same AWS region. For a table that includes Tableau Cloud pods and associated regions, see [IP Addresses for Tableau Cloud](https://help.tableau.com/current/online/en-us/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
9. Enter the Endpoint Service Name from AWS. The endpoint service name begins with "com.amazonaws.vpce".
10. If required or allowed by the endpoint service, enter the endpoint service's Custom Address. The group that administers the AWS endpoint service can help determine if you need or have the option for custom address in this field.
11. Select Create to create the private connection.

![The Create Private Connection dialog](/tableau/current/en-us/online/en-us/Img/private_connect_create_private_connection.png)

#### For Azure

The interface for creating an Azure private connection depends on your data provider. Each of the following topics covers the whole process, including creating the private connection in TCM:

- [Outbound Private Connect for Snowflake on Azure](https://help.tableau.com/current/online/en-us/private_connect_setup_azure_snowflake.htm)
- [Outbound Private Connect for Databricks on Azure](https://help.tableau.com/current/online/en-us/private_connect_setup_azure_databricks.htm)

## Private Connection Status

After the private connection is created, it's added to the table of private connections, and begins in the Allocating state.

Select Sync in the private connection's Actions menu (...) to check for updates in the private connection's status.

The following table describes the statuses of private connections.

<table class="table--plain">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><strong>Status</strong>
                            </td>
                            <td><strong>Description</strong>
                            </td>
                            <td><strong>Next Steps</strong>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                Allocating
                            </td>
                            <td>The private connection is being provisioned. This is a pending state that concludes with either success or failure.</td>
                            <td>Select <span class="uicontrol">Sync</span> in the <span class="uicontrol">Actions</span> menu (...) to check for updated status every few minutes until the status changes. For AWS, if the status never changes from Allocating, check to make sure your Tableau Cloud site and the endpoint service are in the same AWS area. Provisioning in Azure can take up to 30 minutes.</td>
                        </tr>
                        <tr>
                            <td>
                                Pending Acceptance
                            </td>
                            <td>
                                <p>Provisioning is waiting for acceptance. The private connection needs to be accepted by the endpoint service in AWS, or the private endpoint needs to be approved or authorized in Azure.</p>
                            </td>
                            <td>
                                <ul>
                                    <li><strong>AWS:</strong> Accept the connection in AWS. Optionally configure the endpoint service in AWS so that it doesn't require acceptance.</li>
                                    <li><strong>Azure:</strong> Approve or authorize the private endpoint in Azure or in the data provider. For details, see the topic for your data provider under <a href="https://help.tableau.com/current/online/en-us/private_connect_setup_azure.htm" class="xref">Outbound Private Connection Set Up: Azure</a>.</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                Rejected Remotely
                            </td>
                            <td>
                                <p>The private endpoint or private connection was rejected. This is an error state.</p>
                            </td>
                            <td>
                                <ul>
                                    <li><strong>AWS:</strong> Make sure that the endpoint service is configured to allow connections from Tableau Cloud. Verify the IAM ARN is an allowed principal on the AWS endpoint service.</li>
                                    <li><strong>Azure:</strong> A rejected private endpoint connection can't be approved later. Delete the private connection, create it again, and approve the new private endpoint.</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                Ready
                            </td>
                            <td>Provisioning is complete and the private connection can be assigned to sites.</td>
                            <td>Select <span class="uicontrol">Assign to Sites</span> in the <span class="uicontrol">Actions</span> menu (...) to assign the private connection to sites. After a private connection is assigned to a site, site administrators can see it in the site settings <span class="uicontrol">Private Connect</span> tab, and creators can use it to create content.</td>
                        </tr>
                        <tr>
                            <td>
                                Inactive
                            </td>
                            <td>The private connection is configured but inactive. After 30 days of being Inactive, the private connection is deleted.</td>
                            <td>Delete the private connection if it's not being used, or resolve the reason it's Inactive.</td>
                        </tr>
                    </tbody>
                </table>

![A cloud administrator's table of private connections](/tableau/current/en-us/online/en-us/Img/private_connect_cloud_admin_private_connection_table.png)

### Azure account and companion statuses

An Azure private connection to Databricks can include a storage account. An Azure private connection to Snowflake can include an internal stage. If you configured one, the private connection has two statuses.

- Each part has its own status, which can be Allocating, Pending Acceptance, Ready, or Error. Hover over the status in the table to see both.
- The Status column shows the account status until the account is Ready, and then shows the status of the storage account or internal stage.
- The private connection is Ready only when both are ready, and you can assign it to sites only then.

## Assign a Private Connection to Sites

After a private connection's status is Ready, it can be assigned to sites. After a private connection is assigned to a site, site administrators can see it in the site settings Private Connect tab, and creators can use it to create workbooks and data sources. Data traffic that uses a private connection never traverses the public internet.

To assign a private connection to sites:

1. Find the private connection in the list of private connections.
2. Select Assign to Sites in the Actions menu (...).
3. Select or deselect sites to change the private connection assignment. You can search for sites using the search bar, or select the check box in the table heading to select or deselect all sites. The number in the Save Assignment button indicates the total number of sites that the private connection will be assigned to.
4. Select Save Assignment.

## View Azure connection details

To see the settings and details for an Azure private connection:

1. Find the private connection in the list of Azure private connections.
2. Select Connection Details in the Actions menu (...).

For Snowflake, Connection Details shows the values you entered, plus the Account Private Endpoint ID and the Internal Stage Private Endpoint ID. These are the IDs of the private endpoints that Tableau Cloud created. You need the Internal Stage Private Endpoint ID to authorize the internal stage endpoint in Snowflake.

If you turned off the internal stage or storage account configuration when you created the private connection, Connection Details doesn't show those fields.

## Edit the Private Connection Description

To edit the description of a private connection:

1. Find the private connection in the list of private connections.
2. Select Edit Description in the Actions menu (...).
3. Edit the description.
4. Select Save.

The description has no functional effect on the private connection, but can help administrators distinguish one private connection from another.

## Delete a Private Connection

To delete a private connection:

1. Find the private connection in the list of private connections.
2. Select Delete in the Actions menu (...).
3. Select Delete in the **Delete Private Connection** dialog.

You can't undo a deletion. After the private connection is deleted, workbooks and data sources that use the private connection won't work. Furthermore, because every private connection is assigned a unique connection address at creation time, recreating the private connection won't resolve broken workbooks and data sources. If, however, both the deleted private connection and the recreated private connection use a custom address, and those addresses are the same, the workbooks and data sources will continue to work after private connection delete and recreation.