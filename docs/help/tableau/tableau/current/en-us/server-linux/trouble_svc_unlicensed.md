---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15a8c0ce3e6e2565442dd8aa7834d4afb352cab745a11be6b7587230352ab044
title: Handle an Unlicensed Server Process
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f33ac8cfe342084259726caa7cf171feeb7ed3e0a8ba7837a422b6d97567a1e2
description: Handle an unlicensed server process on Tableau Server.
---
[Skip to main content](#main-content)

# Handle an Unlicensed Server Process

There are several status indicators on the Tableau Server Status page that help you understand the state of Tableau Server processes. An orange-color status box, "Unlicensed", indicates that one of the server processes is unable to retrieve the Tableau Server license information.

In the image below, one of the VizQL processes is unlicensed:

![A table that shows the current state of Tableau Server processes.](/tableau/current/en-us/server-linux/en-us/Img/server_status_orange.png)

There may be several reasons why a process is unable to access licensing information. For example, there may be network issues preventing a process running on an additional node from communicating with the licensing service on the initial node. Or, the unlicensed process may be getting sent more requests than it can accept at a particular moment and can’t handle the licensing request. The impact to users depends on which process is unable to confirm its license, and whether there are other instances of the process on one of the server nodes. In the case of the unlicensed VizQL process above, some users may be able to access views while others cannot.

To resolve the problem, [stop](https://help.tableau.com/current/server-linux/en-us/cli_stop_tsm.htm#stop), then [start](https://help.tableau.com/current/server-linux/en-us/cli_start_tsm.htm#start) Tableau Server.