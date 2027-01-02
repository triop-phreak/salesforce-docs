---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5c8f068df9d4e2383ee0db6bde01a3a5d64366ca64ba2cd0a2f8a6b1aa54516
title: PardotTenant Tooling API Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/tenant-tooling-api-reference.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/tenant-tooling-api-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dbeb25dc808ac1bec76de54e5d4f4b83164c68d2de3eb2168d8dc9b21d1a792
products:
  - Marketing Cloud Account Engagement
---
# PardotTenant Tooling API Reference

This [Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm) object represents an Account Engagement business unit. It’s available in API version 56.0 and later.

- Queue a new account or business unit with the SOAP operation `create()`, or with the REST HTTP verb `POST`.
- Query an existing account or business unit with the SOAP operations `query()`, and `retrieve()`, or with the REST HTTP verb `GET`.
- Update an existing account or business unit with the SOAP operation `update()`, or with the REST HTTP verb `PATCH`.

## Supported Soap Calls

- `create()`
- `query()`
- `retrieve()`
- `update()`

## Supported REST HTTP Methods

- `GET`
- `PATCH`
- `POST`

## Fields

| Field Name             | Type      | Description                                                                                                                                                                                                                                                        |
| ---------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CreationStatus         | string    | The operational status of the Account Engagement business unit.                                                                                                                                                                                                    |
| InitialPardotAdminId   | reference | A reference to the Salesforce User ID associated with this Account Engagement business unit.                                                                                                                                                                       |
| PardotTenantId         | string    | The id of the Account Engagement business unit for this record.                                                                                                                                                                                                    |
| PardotTenantName       | string    | The name of the Account Engagement business unit.                                                                                                                                                                                                                  |
| PardotTenantStatusCode | string    | Metadata about the operational status of the Account Engagement business unit. The possible values are <ul> <li>`InsufficientLicenseLimits`</li><li>`InvalidRequest`</li><li>`PardotAccountNotFound`</li><li>`UnknownError`</li><li>`UsernameCollision` </li></ul> |

## Create a PardotTenant

Queue the creation of a PardotTenant record by setting:

1. A valid User ID as the value for the field `InitialPardotAdminId`.
2. A unique value for `PardotTenantName`, if your organization supports multiple Account Engagement business units.

## Verify the Status of a PardotTenant

To find the status of an Account Engagement business unit after its creation has been queued, query the account for a given ID. A value of `CREATING` in `CreationStatus` indicates that the creation process is in progress. A value of `CREATED` in `CreationStatus` indicates that the creation process is finished.

## Update a PardotTenant

Under limited circumstances, updates are allowed to a PardotTenant record.

- Any change to the `PardotTenantName` field, which doubles as the company name of your business unit.
- Removing a PardotTenant in an error state. To do so, change the `CreationStatus` of the record to `DELETED`. One of the following must be true:
  - The PardotTenant record has a value of `ERROR` for `CreationStatus`.
  - The PardotTenant record has a value of `CREATING`, `UPDATING`, or `DELETING` for `CreationStatus`, and isn't modified within the past hour.

## Delete a PardotTenant

Outside the error state described in [Update a PardotTenant](#update-a-pardottenant), deleting a PardotTenant isn’t supported.

## Error Messages

| Error Message                                                   | Description                                                                                                                                       |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `No Id on record to update`                                     | You didn’t provide the Id field in the request payload, so we can’t update a specific record.                                                     |
| `Attempted record update is not for a PardotTenant`             | The attempted record update isn’t for a PardotTenant.                                                                                             |
| `Could not find record to update for given Id`                  | No record with the given ID could be found for update.                                                                                            |
| `Record was not in error state before attempted deletion`       | The record wasn’t in an error state before the attempted deletion. You can only delete a record that has a value of `Error` for `CreationStatus`. |
| `Record has a PardotTenantId configured and can not be deleted` | The record has a `PardotTenantId` configured and can't be deleted.                                                                                |
