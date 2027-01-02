---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1c3cf6b9da7ad617e666bc7c13a203195982050163f98ee69e3f6bcb44749cfa
title: MuleSoft Composer for Salesforce Glossary
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/composer-salesforce/ms_composer_glossary.md
canonical_url: https://docs.mulesoft.com/composer-salesforce/ms_composer_glossary
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9faf8ebfaea65ef63348695240befbb6e8c92044c679493a1e0efedc68e3041f
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
---
product: Composer for Salesforce
---

# MuleSoft Composer for Salesforce Glossary

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

activate

The process of starting a flow.

clone

The process of copying a flow, including all actions and triggers, in its entirety.

Composer Task

A Composer Task is any action executed on a Composer Connector, including but not limited to read,
create, update, and delete.

connection

The credentials that give you access to a system where you want to access data: the username and
password, and the URL where you enter them to gain access. Some systems require additional
information such as a security token.

copy

The process of duplicating a portion of a flow. You can copy records, triggers, and actions.

data pill

A variable that allows you to reference a field name or other data structure from within a flow.

data structure

Structures that store data in a system. For example, Salesforce stores data in sObjects and fields,
and Google Sheets stores information in sheets, rows, and cells.

edit

The process of modifying an existing flow, action, or trigger.

for each

A logic option that allows you to specify an action for each trigger criteria that is met.

flow

An automated process that connects to a system and then performs actions on data from that system:

- **action**: Something you do with the data fetched from a connection, such as copying a record or
  row from one system to another.

- **step**: A trigger, or one or more actions. Steps include the logic needed to decide whether to
  perform the step or skip it. A step optionally includes a connection different from the initial
  trigger.

- **trigger**: The first step of every flow, a trigger is something that starts the automated
  process defined in a flow. A trigger is either an event such as "a new record is created," or a
  specified point in time. Time-based triggers are called schedulers. The first step of every flow
  is a trigger.

if/else

A logic option that allows you to set conditions and execute actions only when specific criteria are
met. This enables you to create flows that cover more than one linear branch, without the need to
create separate flows.

logic

The circumstances or requirements that must be met before an action is taken: if/else statements or
for-each statements. Insert logic into steps as needed to ensure actions are taken only on the data
that should be acted on, not on all the data returned.

monitor

The process of reviewing activated flows to ensure that they are running successfully.

record

A collection of fields and data types in Composer. A flow triggers either on a schedule or as a
result of a change on a record. That record is then processed through each step in the flow.

repair

An action to refresh the access token to reconnect your OAuth connection.

RPA API Calls

Robotic Process Automation (RPA) API Call occur when a customer invokes an API to perform an
operation, including, but not limited to lookup, validate, create, update, or delete data in a
system as part of an RPA process.

RPA Bot Minutes

Robotic Process Automation (RPA) Bot Minutes are the number of minutes running process automations
across all bot sessions. A single bot may run multiple parallel sessions, with RPA Bot Minutes
counting for each parallel session. Multiple bots may be configured to run the same process, with
RPA Bot Minutes counting for each of these separate bot sessions. Test runs or process runs in the
test phase are also counted towards RPA Bot Minutes.

schedule

The process of automating the start of a flow at regular intervals.

scheduler

The mechanism by which flows are scheduled.

system

Composer connects to systems such as Salesforce, NetSuite, and Google Sheets to execute automated
processes which you build, test, and activate as flows. Connections to a system can be made during
any step in a flow. Flows must connect to a system during the first step, the trigger or scheduler,
even if that system is the same Salesforce org where Composer is hosted.

task

A change made by Composer for Salesforce to an object or record in the target system(s) of an
integration flow that is an insertion, update, or deletion.

test

The process used to ensure that triggers and actions function properly when constructing a flow.

## See Also

- [Mulesoft Composer for Salesforce: Overview](https://docs.mulesoft.com/composer-salesforce/ms_composer_overview)

- [MuleSoft Composer for Salesforce: Getting Started](https://docs.mulesoft.com/composer-salesforce/ms_composer_prerequisites)

- [Composer Connector Reference](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference)

- [Knowledge Articles](https://help.salesforce.com/s/)
