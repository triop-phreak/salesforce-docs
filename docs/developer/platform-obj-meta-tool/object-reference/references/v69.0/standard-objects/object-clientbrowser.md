---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c810e25d3b44d5f56cef9325859b5ff12d82312df1d1358d63aae988cb400460
title: ClientBrowser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-clientbrowser.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-clientbrowser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a800050398b3c3238b86f5ebd393f3ec0847b8d7030dc6d9dd7cd162c07603e
products:
  - Salesforce Platform
---

# ClientBrowser

Represents a cookie added to the browser upon login, and also includes information about the browser application where the cookie was inserted.

## Supported Calls

`describeSObjects()`, `delete()`, `query()`, `retrieve()`

## Fields

### FullUserAgent

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** Detailed information about the client (browser). For example, `Mozilla/5.0 (Windows; U; Windows NT 5.1; en-US; rv:1.9.0.1) Gecko/2008070208 Firefox/3.0.1`

### LastUpdate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Represents the last time the cookie was changed.

### ProxyInfo

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The browser’s current proxy information.

### UsersId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the user associated with this item.

This is a relationship field.
- **Relationship name:** Users
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

At every login, the device the login request is from is checked against the known devices using ClientBrowser. A match means a cookie was found on the browser that matches an entry in the ClientBrowser table, so the device is known. No match means that no matching cookie was found, so the device is unknown, and the user is asked to confirm their identity.

