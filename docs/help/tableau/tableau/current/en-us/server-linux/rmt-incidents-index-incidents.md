---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1352ec1a93d19051fd7ebe15a078f999c814794d27a6b970de143ccd566d00b
title: Tableau Resource Monitoring Tool - Incidents
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/rmt-incidents-index-incidents.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/rmt-incidents-index-incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22c5d45a961c3029eaa208ceacf21e6fb3ea7f81efa9c3ddb6f2434a54623161
description: Understand system-defined and configurable incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Tableau Resource Monitoring Tool - Incidents

Incidents are reported for events that are unusual and may require human attention. Incidents can be configured for a variety of events either at a global level or can be customized for each environment.

To see current incidents reported for an environment, after selecting an environment, from the Incidents menu, select All Incidents to see a list of all incidents logged and reported.

You may also receive a notification through email or Slack depending on your settings for notifications. To learn more about how notifications work, see [Notifications](https://help.tableau.com/current/server-linux/en-us/rmt-config-configGui.htm#notifications).

You can generally categorize incidents into two types:.

1. Incidents that are set by default and cannot be changed. We will refer to these as “**system-defined incidents**”.
2. Incidents that can be configured by you. We will refer to these as “**configurable incident**s”.

All incidents have an incident severity level. The severity level is something that is specifically defined. For system-defined incidents, Resource Monitoring Tool sets the severity levels, and for configurable incidents, you set the severity level depending on what is right for your environment.

Here is the list of severity levels:

| Severity Level | Key | Description |
| --- | --- | --- |
| Info | `information` | When you wish to be informed of an incident that does not cause service distruption. |
| Warning | `warning` | Incidents causing possible service disruptions. |
| Critical | `critical` | Incidents causing major service disruption or the service is down entirely. |

## System-defined incidents

The following is a list of system incidents that are set by default and cannot be changed.

<table class="simple-table">
                    <thead>
                        <tr class="header">
                            <th style="text-align: left;">Incident</th>
                            <th style="text-align: left;">Incident Level</th>
                            <th style="text-align: left;">Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="odd">
                            <td style="text-align: left;">Agent Down</td>
                            <td style="text-align: left;">
                                <p><code>warning</code>
                                </p>
                            </td>
                            <td style="text-align: left;">An incident is logged and reported when either one or more Agents are down, and the RMT Server is unable to communicate with the Agent. </td>
                        </tr>
                        <tr class="odd">
                            <td style="text-align: left;">Agent Unlicensed</td>
                            <td style="text-align: left;"><code>critical</code>
                            </td>
                            <td style="text-align: left;">
                                <p>This can happen if Tableau Server is not properly licensed to use Tableau Resource Monitoring Tool, or due to connection issues. For more information on the possible causes, see <a href="https://help.tableau.com/current/server-linux/en-us/rmt-incidents-agents-unlicensed.htm" class="xref">Agent Incidents</a></p>
                            </td>
                        </tr>
                        <tr class="even">
                            <td style="text-align: left;">Environment Down</td>
                            <td style="text-align: left;"><code>critical</code>
                            </td>
                            <td style="text-align: left;">An incident is logged and reported when Tableau Server is offline. </td>
                        </tr>
                    </tbody>
                </table>

## Configurable incidents

These incidents can be configured based on your environment characteristics and organizational priorities. Following are the events that you can configure severity levels and, or thresholds. The links provide more details on what you can configure for each of the events.

- [Extract Failure Incidents](https://help.tableau.com/current/server-linux/en-us/rmt-incidents-extract-failure.htm)
- [Hardware Incidents](https://help.tableau.com/current/server-linux/en-us/rmt-incidents-hardware.htm): Includes CPU and memory usage, memory availability, disk space, and disk queue length.
- [Hyper Spooling Incidents](https://help.tableau.com/current/server-linux/en-us/rmt-incidents-hyper-spooling.htm)
- [Slow Query Incidents](https://help.tableau.com/current/server-linux/en-us/rmt-incidents-slow-query.htm)
- [Slow Views Incidents](https://help.tableau.com/current/server-linux/en-us/rmt-incidents-slow-view.htm)

To configure incidents at the global level:

1. From the Admin menu, select Global Configuration.
2. In the Incidents tab, configure the threshold and severity levels for the incidents.

Global configurations are applied to existing environments or any new environments created unless the environment is using custom thresholds.

## Other articles in this section