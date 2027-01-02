---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18ef1d0d1ccc1ac53433554cd9dc3a05d2745deaa640c714211260aad35355f6
title: Integrating with Applications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/scriptprogramming/integratingwithapplications.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/integratingwithapplications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a56496c5aed448e419a1c46136a1c72b4c7adb5ff084d1c2bf2d2850c99e4ab9
products:
  - B2C Commerce
---
# Integrating with Applications

Integrate external applications with B2C Commerce using data exchange protocols.

| Data Exchange Protocol                      | Description                                                                                                                                                                                                             |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WSDL 1.0 (Web Services Definition Language) | XML format that lets service interfaces be described, along with the details of their binds to specific protocols. Used to generate server and client code and for configuration.                                       |
| SOAP 1.1 (Simple Object Access Protocol)    | XML-based, extensible message envelope format, with 'bindings' to underlying protocols (for example, HTTP, SMTP and XMPP).                                                                                              |
| Remote Procedure Calls (RPC)                | Presents a distributed function (or method) call interface. Typically the base unit of RPC Web Services is the WSDL operation.                                                                                          |
| Document style Web Service                  | Supported in the _unwrapped_ mode                                                                                                                                                                                       |
| HTTP or HTTPS protocol                      | B2C Commerce supports many types of URLs and can transfer various content.                                                                                                                                              |
| File Transfer Protocol (FTP)                | Supports upload and download of files on the back-end such as XML and CSV, with B2C Commerce acting as an FTP client.                                                                                                   |
| SMTP                                        | Email can be sent from B2C Commerce to other systems.                                                                                                                                                                   |
| WebDAV                                      | Administrators and developers use WebDAV to manage files and folders on B2C Commerce servers.                                                                                                                           |
| HTML UI                                     | Business Manager provides an HTML user interface to manage system data and to upload and download data feeds, product images, and other static content. More HTML interfaces might be implemented for user interaction. |
| URLs                                        | External systems can call B2C Commerce URLs.                                                                                                                                                                            |
