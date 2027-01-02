---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4817c24e9beee47095afa450b133912f520f48bf13c6000769b1e693988b485f
title: Modifying Endpoints
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/modify-endpoints.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/modify-endpoints
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7e1a9a862569a451cf1a555cb64456e94e7b10482129a6ffce191e64bade1167
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Modifying Endpoints

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Although endpoint settings don’t often require changes, you might need to modify them under certain
circumstances. For example:

- Customers move their data center, so you must change the IP address or host name.

- Customers update their credentials, so you must change the user credentials in the endpoint
  configuration.

- Customers change their file naming conventions and response timeout requirements, so you must
  change these configurations for the endpoint.

- The downstream API that receives translated inbound data moves from one region to another, so you
  must change the endpoint URL.

To modify an endpoint:

1.  Access the endpoint you want to modify from the endpoint owner’s page (the **<host>**,
    **<partner>**, or third-party page, depending on the endpoint).

2.  Click **Edit**.

3.  Modify the desired settings. What you can modify depends on the endpoint protocol and usage, as
    described in the following sections:

    - [AS2 Receive Endpoints](#as2-receive)

    - [AS2 Send Endpoints](#as2-send)

    - [FTP Receive Endpoints](#ftp-receive)

    - [FTP Send Endpoints](#ftp-send)

    - [SFTP Receive Endpoints](#sftp-receive)

    - [SFTP Send Endpoints](#sftp-send)

    - [HTTP Receive Endpoints](#http-receive)

    - [HTTP Send Endpoints](#http-send)

    - [HTTPS Receive Endpoints](#https-receive)

    - [HTTPS Send Endpoints](#https-send)

4.  Click **Save** to save your changes.

5.  On the confirmation window that opens, select the **I understand the effects of these actions**
    checkbox and then click **Confirm**.

    Partner Manager displays a **Deploy** button next to the modified endpoint.

6.  Click **Deploy** to keep the endpoint changes.

7.  On the confirmation window that opens, select the **I understand the effects of these actions**
    checkbox and then click **Confirm**.

    Partner Manager redeploys the endpoint and all message flows that use the endpoint.

    If required, Partner Manager also automatically deploys the Mule runtime applications that
    Partner Manager uses. The deployment of Mule runtime applications can take up to five minutes or
    longer to complete, depending on how many runtime applications are affected.

## AS2 Receive Endpoints

You can modify the following fields for an AS2 Receive from Partners endpoint:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Redeploys the Runtime Application for the Endpoint</th></tr></thead><tbody><tr><td><p>Endpoint name</p></td><td><p>Yes</p></td></tr><tr><td><p>Description</p></td><td><p>Yes</p></td></tr><tr><td><p>Enforce security level and associated fields</p></td><td><p>No</p></td></tr></tbody></table>

## AS2 Send Endpoints

You can modify the following fields for an AS2 Send to Partners endpoint:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Redeploys the Runtime Application for the Endpoint</th></tr></thead><tbody><tr><td><p>Authentication type and associated fields</p></td><td><p>No</p></td></tr><tr><td><p>Connection timeout</p></td><td><p>No</p></td></tr><tr><td><p>Description</p></td><td><p>No</p></td></tr><tr><td><p>Encryption algorithm</p></td><td><p>No</p></td></tr><tr><td><p>Endpoint name</p></td><td><p>No</p></td></tr><tr><td><p>Filename pattern</p></td><td><p>No</p></td></tr><tr><td><p>&lt;host&gt; AS2 identifier</p></td><td><p>No</p></td></tr><tr><td><p>&lt;host&gt; keystore</p></td><td><p>Yes</p></td></tr><tr><td><p>Maximum retry attempts</p></td><td><p>No</p></td></tr><tr><td><p>MDN signature algorithm</p></td><td><p>No</p></td></tr><tr><td><p>Message subject</p></td><td><p>No</p></td></tr><tr><td><p>&lt;partner&gt; AS2 identifier</p></td><td><p>No</p></td></tr><tr><td><p>&lt;partner&gt; AS2 URL, except for changing <code>HTTP</code> to <code>HTTPS</code> or vice versa</p></td><td><p>No</p></td></tr><tr><td><p>Request receipt</p></td><td><p>No</p></td></tr><tr><td><p>Respond to email address</p></td><td><p>No</p></td></tr><tr><td><p>Retry interval</p></td><td><p>No</p></td></tr><tr><td><p>Signature algorithm</p></td><td><p>No</p></td></tr></tbody></table>

## FTP Receive Endpoints

You can modify the following fields for an FTP Receive from Partners or Source at Host endpoint:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Redeploys the Runtime Application for the Endpoint</th></tr></thead><tbody><tr><td><p>Archival path</p></td><td><p>Yes</p></td></tr><tr><td><p>Endpoint name</p></td><td><p>Yes</p></td></tr><tr><td><p>Description</p></td><td><p>No</p></td></tr><tr><td><p>File name pattern</p></td><td><p>Yes</p></td></tr><tr><td><p>Host</p></td><td><p>Yes</p></td></tr><tr><td><p>Password</p></td><td><p>Yes</p></td></tr><tr><td><p>Polling frequency</p></td><td><p>Yes</p></td></tr><tr><td><p>Port</p></td><td><p>Yes</p></td></tr><tr><td><p>Character encoding override</p></td><td><p>Yes</p></td></tr><tr><td><p>Size check wait time</p></td><td><p>Yes</p></td></tr><tr><td><p>Source path</p></td><td><p>Yes</p></td></tr><tr><td><p>Username</p></td><td><p>Yes</p></td></tr></tbody></table>

## FTP Send Endpoints

You can modify the following fields for an FTP Send to Partners or Target at Host endpoint:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Redeploys the Runtime Application for the Endpoint</th></tr></thead><tbody><tr><td><p>Description</p></td><td><p>No</p></td></tr><tr><td><p>Endpoint name</p></td><td><p>No</p></td></tr><tr><td><p>File name pattern</p></td><td><p>No</p></td></tr><tr><td><p>Host</p></td><td><p>No</p></td></tr><tr><td><p>Password</p></td><td><p>Yes</p></td></tr><tr><td><p>Port</p></td><td><p>No</p></td></tr><tr><td><p>Target path</p></td><td><p>No</p></td></tr><tr><td><p>Username</p></td><td><p>Yes</p></td></tr></tbody></table>

## SFTP Receive Endpoints

You can modify the following fields for an SFTP Receive from Partners or Source at Host endpoint:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Redeploys the Runtime Application for the Endpoint</th></tr></thead><tbody><tr><td><p>Endpoint name</p></td><td><p>Yes</p></td></tr><tr><td><p>Description</p></td><td><p>No</p></td></tr><tr><td><p>Host</p></td><td><p>Yes</p></td></tr><tr><td><p>Port</p></td><td><p>Yes</p></td></tr><tr><td><p>Character encoding override</p></td><td><p>Yes</p></td></tr><tr><td><p>Authentication type</p></td><td><p>Yes</p></td></tr><tr><td><p>Username</p></td><td><p>Yes</p></td></tr><tr><td><p>Password</p></td><td><p>Yes</p></td></tr><tr><td><p>SSH</p></td><td><p>Yes</p></td></tr><tr><td><p>Source path</p></td><td><p>Yes</p></td></tr><tr><td><p>Polling frequency</p></td><td><p>Yes</p></td></tr><tr><td><p>Size check wait time</p></td><td><p>Yes</p></td></tr><tr><td><p>File name pattern</p></td><td><p>Yes</p></td></tr><tr><td><p>Archival path</p></td><td><p>Yes</p></td></tr></tbody></table>

## SFTP Send Endpoints

You can modify the following fields for an SFTP Send to Partners or Target at Host endpoint:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Redeploys the Runtime Application for the Endpoint</th></tr></thead><tbody><tr><td><p>Endpoint name</p></td><td><p>No</p></td></tr><tr><td><p>Description</p></td><td><p>No</p></td></tr><tr><td><p>File name pattern</p></td><td><p>No</p></td></tr><tr><td><p>Host</p></td><td><p>No</p></td></tr><tr><td><p>Port</p></td><td><p>No</p></td></tr><tr><td><p>Authentication type</p></td><td><p>Yes</p></td></tr><tr><td><p>Username</p></td><td><p>Yes</p></td></tr><tr><td><p>Password</p></td><td><p>Yes</p></td></tr><tr><td><p>SSH</p></td><td><p>Yes</p></td></tr><tr><td><p>Target path</p></td><td><p>No</p></td></tr><tr><td><p>Filename pattern</p></td><td><p>No</p></td></tr></tbody></table>

## HTTP Receive Endpoints

You can modify the following fields for an HTTP Receive from Partners or Source at Host endpoint:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Redeploys the Runtime Application for the Endpoint</th></tr></thead><tbody><tr><td><p>Connection idle timeout (in milliseconds)</p></td><td><p>Yes</p></td></tr><tr><td><p>Description</p></td><td><p>Yes</p></td></tr><tr><td><p>Endpoint name</p></td><td><p>Yes</p></td></tr><tr><td><p>Manage with API Manager and API Auto discovery ID</p></td><td><p>Yes</p></td></tr><tr><td><p>Preserve Public URL of Ingress application</p></td><td><p>Yes</p></td></tr></tbody></table>

## HTTP Send Endpoints

You can modify the following fields for an HTTP Send to Partners or Target at Host endpoint:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Redeploys the Runtime Application for the Endpoint</th></tr></thead><tbody><tr><td><p>Authentication type and associated fields</p></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><p>Endpoint name</p></td><td><p>No</p></td></tr><tr><td><p>Description</p></td><td><p>No</p></td></tr><tr><td><p>URL</p></td><td><p>No</p></td></tr><tr><td><p>Response timeout (in milliseconds)</p></td><td><p>No</p></td></tr></tbody></table>

## HTTPS Receive Endpoints

You can modify the following fields for an HTTPS Receive from Partners or Source at Host endpoint:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Redeploys the Runtime Application for the Endpoint</th></tr></thead><tbody><tr><td><p>Authentication type and associated fields</p></td><td><p>Yes</p></td></tr><tr><td><p>Connection idle timeout (in milliseconds)</p></td><td><p>Yes</p></td></tr><tr><td><p>Credentials</p></td><td><p>Yes</p></td></tr><tr><td><p>Description</p></td><td><p>Yes</p></td></tr><tr><td><p>Endpoint name</p></td><td><p>Yes</p></td></tr><tr><td><p>Manage with API Manager and API Auto discovery ID</p></td><td><p>Yes</p></td></tr><tr><td><p>Preserve Public URL of Ingress application</p></td><td><p>Yes</p></td></tr></tbody></table>

## HTTPS Send Endpoints

You can modify the following fields for an HTTPS Send to Partners or Target at Host endpoint:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Redeploys the Runtime Application for the Endpoint</th></tr></thead><tbody><tr><td><p>Authentication type and associated fields</p></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><p>Certificate</p></td><td><p>Yes</p></td></tr><tr><td><p>Description</p></td><td><p>No</p></td></tr><tr><td><p>Endpoint name</p></td><td><p>No</p></td></tr><tr><td><p>Response timeout (in milliseconds)</p></td><td><p>No</p></td></tr><tr><td><p>URL</p></td><td><p>No</p></td></tr></tbody></table>

## See Also

- [Endpoints](https://docs.mulesoft.com/partner-manager/latest/endpoints)

- [Creating Endpoints](https://docs.mulesoft.com/partner-manager/latest/create-endpoint)

- [Deleting Endpoints](https://docs.mulesoft.com/partner-manager/latest/delete-endpoints)
