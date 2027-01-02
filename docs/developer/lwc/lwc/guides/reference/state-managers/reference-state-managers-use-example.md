---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9de44ac693651a1b30419144d2831075779c85857bb841c2523859f7d7ea3086
title: "Example: Use a Built-in State Manager"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/state-managers/reference-state-managers-use-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f54c652aff78a10f5a7e075675a22c0c778f8d61ea1676b75e50ecb1c9b58a40
products:
  - Salesforce Platform
---
# Example: Use a Built-in State Manager

This example is intended to show the simplest possible use of a built-in state manager. The important concepts are the state manager lifecycle, and understanding how to access response values.

**important:** In practice, if your usage pattern is this simple, use the wire service instead. To clearly illustrate essential concepts here, we've over-simplified the example code in this topic. See [Best Practices for State Manager Design](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-design.md) for more guidance on how built-in state managers are intended to be used.

```javascript
import { LightningElement, wire } from 'lwc';
import { gql, graphql } from "lightning/graphql";
import smRecord from "lightning/stateManagerRecord";
import NAME_FIELD from "@salesforce/schema/Account.Name";
import OWNER_NAME_FIELD from "@salesforce/schema/Account.Owner.Name";
import PHONE_FIELD from "@salesforce/schema/Account.Phone";
import INDUSTRY_FIELD from "@salesforce/schema/Account.Industry";
import { getFieldValue } from "lightning/uiRecordApi";

export default class AccountBrowserSimple extends LightningElement {

    // Create a state manager to retrieve account record data
    // This is deliberately simple to illustrate concepts, not
    // a recommended pattern.
    myRecMgr = smRecord({
        recordId: undefined,
        fields: [ NAME_FIELD, INDUSTRY_FIELD ],
        optionalFields: [PHONE_FIELD, OWNER_NAME_FIELD]
    });

    // UX: handle change to selected Account
    handleMenuSelect(event) {
        // Get the selected account record ID
        const accountId = event.detail.value;
        // Update the recordManager
        this.myRecMgr.value.setRecordId(accountId);
    }

    // What's the state of the state manager
    get accountAvailable() {
        return this.myRecMgr.value.status === "loaded";
    }

    // This property provides the record data in the state manager
    get accountData() {
        if (this.accountAvailable) {
            return this.myRecMgr.value.data;
        }
        return undefined;
    }

    // Record data fields for display
    // This is deliberately tedious; don't do this!
    get recName() {
        return getFieldValue(this.accountData, NAME_FIELD);
    }
    get recOwner() {
        return getFieldValue(this.accountData, OWNER_NAME_FIELD);
    }
    get recPhone() {
        return getFieldValue(this.accountData, PHONE_FIELD);
    }
    get recIndustry() {
        return getFieldValue(this.accountData, INDUSTRY_FIELD);
    }

    // UX: Show loading message in account selection menu while
    //     gql query is running
    get accountsLoading() {
        if (this.results) return false;
        return true;
    }

    // This GQL block is simply to get record IDs for some Accounts,
    // for display in a menu in the component. It's purely for the UX,
    // and has nothing to do with state managers
    results; // Account IDs and Names, for the selection menu only
    errors;
    @wire(graphql, {
        query: gql`
            query AccountWithName {
                uiapi {
                    query {
                        Account(first: 10) {
                            edges {
                                node {
                                    Id
                                    Name {
                                        value
                                    }
                                }
                            }
                        }
                    }
                }
            }
        `,
    })
    graphqlQueryResult({ data, errors }) {
        if (data) {
            this.results = data.uiapi.query.Account.edges.map((edge) => edge.node);
        }
        this.errors = errors;
    }

    get stateDump() {
        return JSON.stringify(this.myRecMgr.value, null, 2);
    }
}
```

```html
<template>
    <lightning-card title="Example: Account Browser">

        <!-- This section element is purely user interface, providing a
            simple menu of accounts to view details for. -->
        <section class="slds-p-around_small" title="Select an Account">
            <template lwc:if={results}>
                <lightning-button-menu
                    alternative-text="Select Account"
                    icon-name="utility:account"
                    onselect={handleMenuSelect}
                    loading-state-alternative-text="Loading accounts…"
                    is-loading={accountsLoading}
                >
                    <template for:each={results} for:item="account">
                        <lightning-menu-item
                            label={account.Name.value}
                            value={account.Id}
                            key={account.Id}
                            >
                        </lightning-menu-item>
                    </template>
                </lightning-button-menu>
            </template>
        </section>

        <!-- This section displays data using the `lightning/stateManagerRecord`
            built-in state manager. -->
        <section class="slds-p-around_small" title="Account Data">

            <!-- Important: verify state manager data is ready/loaded -->
            <template lwc:if={accountAvailable}>
                <!-- This is deliberately hideous. You can do better. -->
                Account name: {recName}<br/>
                Industry: {recIndustry}<br/>
                Phone: {recPhone}<br/>
                Account Manager: {recOwner}<br/>
            </template>

            <!-- Debugging and inspection of state manager -->
            <hr/>
            <section class="slds-p-around_small">
                <textarea rows="10" cols="40">{stateDump}</textarea>
            </section>
        </section>
    </lightning-card>
</template>
```
