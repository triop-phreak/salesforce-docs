---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fad3f13182545a4e9ecfa12df2d6a10233a858efab0e79b90a393906211d7dd
title: Handle an Unlicensed Server Process
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7404a1f18cfdb32d7f71251f56002921db0e905d15fee1ef0e0259c70197690f
description: Handle an unlicensed server process on Tableau Server.
---
[Skip to main content](#main-content)

# Handle an Unlicensed Server Process

There are several status indicators on the Tableau Server Status page that help you understand the state of Tableau Server processes. An orange-colour status box, "Unlicensed", indicates that one of the server processes is unable to retrieve the Tableau Server licence information.

In the image below, one of the VizQL processes is unlicensed:

![A table that shows the current state of Tableau Server processes.](/tableau/next/en-gb/server-linux/en-gb/Img/server_status_orange.png)

There may be several reasons why a process is unable to access licensing information. For example, there may be network issues preventing a process running on an additional node from communicating with the licensing service on the initial node. Or, the unlicensed process may be getting sent more requests than it can accept at a particular moment and can’t handle the licensing request. The impact to users depends on which process is unable to confirm its licence, and whether there are other instances of the process on one of the server nodes. In the case of the unlicensed VizQL process above, some users may be able to access views while others cannot.

To resolve the problem, [stop](https://help.tableau.com/v0.0/server-linux/en-gb/cli_stop_tsm.htm#stop), then [start](https://help.tableau.com/v0.0/server-linux/en-gb/cli_start_tsm.htm#start) Tableau Server.