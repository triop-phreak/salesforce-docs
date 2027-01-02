---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b21b1d89893bd5503b87641d1cad2428e72cae97dc65b03621119c9f9a7540fc
title: How Mutual SSL Authentication Works
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/ssl_mutual_about.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/ssl_mutual_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a11dfd44b29e5b155bf6ee1c87ad4e9e63fdd203d9fa3d55803fff1db0e974f3
description: Understand how mutual SSL authentication works with Tableau Server.
---
[Skip to main content](#main-content)

# How Mutual SSL Authentication Works

Mutual (or two-way) SSL authentication provides a combination of an encrypted data stream, mutual authentication of both server and client, and direct access convenience. To use mutual SSL with Tableau Server, you need the following:

- External SSL configured on Tableau Server.
- A trusted CA-issued SSL certificate for Tableau Server. The file is a concatenation of CA certificate files. A "CA" is a _certificate authority_ that issues certificates to the client computers that will connect to Tableau Server. The action of uploading the CA certificate file establishes a trust, which enables Tableau Server to authenticate the individual certificates that are presented by the client computers.
- A certificate on each client that will connect to Tableau Server.
- A Tableau Server configured to use mutual SSL.

Tableau Server and the client verify that each other has a valid certificate, and Tableau Server authenticates the user, based on the user name in the client certificate.

The following image shows a little more detail about the sequence of events that occurs with mutual SSL.

![A diagram that shows the communication process between a Tableau Server user and the Tableau Server.](/tableau/current/en-gb/server-linux/en-gb/Img/ssl_mutual02.png)

1. The user navigates to Tableau Server.
2. Tableau Server sends its SSL certificate to the client computer.
3. The client computer verifies the Tableau Server certificate.
4. The client computer sends its certificate to Tableau Server.
5. Tableau Server verifies the client certificate.
6. Tableau Server references the user name in the client certificate to authenticate the user.