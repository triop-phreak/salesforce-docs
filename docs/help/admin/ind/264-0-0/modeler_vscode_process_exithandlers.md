---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf787e91f08f482c8fed010dc9699dfd0f20a6eddc93c109c70b8ad891110a56
title: Exit Handlers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_exithandlers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_exithandlers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4877abb5491225a97aa9b5aef354c69e3f486d2470694afcf21fba223be355b
description: Use an exit handler to validate a business object before it’s returned from a subprocess (child process) to a calling process (parent process). An exit handler appears at the end of a process contract or as a subelement of the View action and is used with actions of the View and Process action types.
products:
  - Consumer Goods
release: "264"
---
# Exit Handlers

Use an exit handler to validate a business object before it’s returned from a subprocess (child process) to a calling process (parent process). An exit handler appears at the end of a process contract or as a subelement of the View action and is used with actions of the View and Process action types.

## Example:

```markup
<Process name="Visit::DetailsProcess" defaultAction="showVisitDetails" schemaVersion="0.0.0.5">
    <Entry>
        <ProcessContext>
            <Declarations>
                <Declaration name="RetailStoreDetail" type="BoRetailStore" />
                <Declaration name="Account" type="BoAccount" />
            </Declarations>
            <Parameters>
                <Input name="BoVisit" type="BoVisit" />
            </Parameters>
        </ProcessContext>
        <EntryActions>
            <Action actionType="LOAD" name="LoadRetailStore" type="BoRetailStore">
                <Parameters>
                    <Input name="pKey" value="ProcessContext::BoVisit.StoreId" />
                </Parameters>
                <Return name="ProcessContext::RetailStoreDetail" />
            </Action>
            <Action actionType="LOAD" name="LoadAccount" type="BoAccount">
                <Parameters>
                    <Input name="pKey" value="ProcessContext::BoVisit.AccountId" />
                </Parameters>
                <Return name="ProcessContext::Account" />
            </Action>
        </EntryActions>
    </Entry>
    <Body>
        <Actions>
            <Action actionType="View" name="showVisitDetails">
                <UIDescription>Visit::DetailsUI</UIDescription>
            </Action>
            <Action actionType="View" name="ShowDetail">
                <UIDescription>Visit::DetailsUI</UIDescription>
                <Events>
                    <Event name="editVisit" action="showRetailOverview" />
                </Events>
            </Action>
            <Action actionType="View" name="showRetailOverview">
                <UIDescription>Visit::RetailStoreCockpitUI</UIDescription>
            </Action>
        </Actions>
    </Body>
    <ExitHandlers>
        <ExitHandler handlerName="beforeExit1" type="Validate" name="ProcessContext::BoVisit">
            <OnValidationError transitionTo="showVisitDetails" />
        </ExitHandler>
    </ExitHandlers>
</Process>
```