---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 29d48aaf72f0bd5f709554e75d1fba60c591a3f90e049cd819561dc8e50a5a80
title: Workday Connector Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/composer-salesforce/ms_composer_workday_reference.md
canonical_url: https://docs.mulesoft.com/composer-salesforce/ms_composer_workday_reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 48a2094dcf2d65d5c37d6039b0f2190d8643598d1858fa29b65be021950c7cd4
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
---
product: Composer for Salesforce
---

# Workday Connector Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use Workday as a data source or data target. Some details of how to work with data in a flow are
specific to the data source or data target, and to the specific trigger or actions you choose.

## Connections

To connect to a system, whether it is a source of data or the target where you are sending data, you
must create a connection with that system’s required credentials. You typically connect to different
systems within a flow and can reuse each connection every time you need to connect.

This system requires the following credential information for its connections:

Connection Name

Enter a connection name that will help you remember the details of this connection. You can reuse
connections multiple times in a single flow, and in more than one flow, and the credentials are
hidden after you create the connection. Therefore, it’s helpful to provide a name that easily
identifies this connection from others.

Only you can see the connection. Other users in your Composer app must create their own connections.

To validate and test connectivity, Workday Connector uses a `Performance_Management` service with
the `Get_Degrees` operation. You must ensure that your service account has the required permissions
to operate on that service:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Security Policy</th><th>Domain/Functional Areas</th><th>Permitted Security Groups</th></tr></thead><tbody><tr><td><p>Set Up: Skills and Experience</p></td><td><p>Worker Profile and Skills</p></td><td><div><div><ul><li><p>HR Administrator</p></li><li><p>HR System</p></li><li><p>Implementers</p></li><li><p>Job and Position Administrator</p></li><li><p>Learning Management System</p></li></ul></div></div></td></tr><tr><td></td><td><p>Implementation</p></td><td><p>Implementers</p></td></tr><tr><td><p>Special OX Web Services</p></td><td><p>Implementation</p></td><td></td></tr></tbody></table>

Tenant Name

The name or ID of your Workday tenant.

For example, if the URL where you log into Workday is `na.workday.com/wday/authgwy/global-modern/`,
then your tenant name is `global-modern`.

To obtain the tenant name from the sandbox:

1.  View the upper left corner of the page, in which the tenant details are displayed in the format
    `Sandbox Type - Tenant Name`.

User Name

The username that you use to log in to Workday.

Password

The password that you use to log in to Workday.

Host Name

The host name of your Workday instance. For example, `wd2-impl-services1.workday.com`.

To find your host name:

1.  Log into Workday via the web interface.

2.  In the search box, type `Public Web Service` and then select **Public Web Service** from the
    search results.

3.  Click on **…​** and select **Web Service > View WSDL**. Check `soapbind:address` to ensure you
    are using the correct host name, for example,
    `<soapbind:address location=”https://hostname/ccx/…​. />`.

## Triggers

Each flow starts with either a _scheduler_ or a _trigger_. Schedulers are set to a default frequency
of 15 minutes. Triggers, such as "each time a new record is created", are defined by you and provide
multiple options related to the data in your system.

Triggers use a polling process to actively check for new updates from an external system. The
polling frequency is 15 seconds.

This system provides the following trigger options:

New or updated object

This trigger checks for a new or updated object in Workday Financial Management. A value is required
in the following field: **Object**.

### Polling Frequency

For triggers in this connector, the **Polling Frequency** field is required. This field enables you
to select how often Composer makes a request to the underling system API to look for changes to
records in active flows. You can select a different polling frequency for each flow in your
organization. With a shorter frequency, the flow executes more often; however, a shorter frequency
consumes more [API calls](https://docs.mulesoft.com/usage-home/automation-credits-usage-and-rates). For example, if you
have an order management flow, you might require nearly real-time updates, which can be achieved
with a 15-second polling interval (which equates to 5760 API calls per day). In contrast, if your
flow updates a pricing catalog, you could poll the flow every hour (which equates to 24 API calls
per day).

## Actions

After you connect to a system and define the trigger or configure a scheduler, you define the
actions that the flow performs. For example, you can copy a record between different systems, such
as Workday and Salesforce. The actions you can perform depend on which system you are connected to.

This system provides the following actions:

Get Worker Details by ID

This action returns the worker details corresponding to the employee’s `Workday ID` that you supply.

Create Worker

This action creates a new worker.

Update Job Requisition

This action updates the details on a job requisition.

Get Customer

This action returns the customer details corresponding to the customer ID that you supply.

Create Object

This action creates a new object in Workday Financial Management. Provide a value for **Object**.

Update Object

This action updates an existing object in Workday Financial Management. Provide a value for the
following fields:

- **Object**

- **Unique ID**

Get Object

This action returns an existing object in Workday Financial Management. Provide a value for the
following fields:

- **Object**

- **ID**

## Object Types

The following object types are available:

- Triggers

  - JOB\_REQUISITIONS

  - WORKER

- Actions

  - COMPANY

  - CONTRACT

  - CUSTOMER

  - INVOICE

  - JOB\_REQUISITIONS

  - PROJECT

  - SALES\_ITEM

  - WORKER

## Custom Fields

Custom fields are not supported. Using MuleSoft Composer, you can access standard field values for
actions and triggers that you set in the Workday record.

## See Also

- [Mulesoft Composer for Salesforce: Overview](https://docs.mulesoft.com/composer-salesforce/ms_composer_overview)

- [MuleSoft Composer for Salesforce: Getting Started](https://docs.mulesoft.com/composer-salesforce/ms_composer_prerequisites)

- [Composer Connector Reference](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference)

- [Knowledge Articles](https://help.salesforce.com/s/)
