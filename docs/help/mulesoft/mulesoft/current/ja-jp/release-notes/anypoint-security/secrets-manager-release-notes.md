---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8969e17d2c93113ef39cfac86be989682c238c4cff743eb5226fd3fedcb67512
title: Secrets Manager Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/anypoint-security/secrets-manager-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/anypoint-security/secrets-manager-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4105c8c59af185d5a81159f6f8bb14943e4e9610f0eeb72f8a6113900b7d10f0
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Secrets Manager Release Notes

## [](#october-2-2025)October 2, 2025

Secrets Manager now supports TLS 1.3 for TLS Contexts. When creating or modifying a TLS Context for Mule, TLS 1.3 from the list of supported protocols. This enhancement enables your Mule applications to leverage the latest security standards, ensuring more secure and performant connections with external services.

## [](#february-20-2021)February 20, 2021

Starting with this release, Secrets Manager no longer uses the lock feature when creating or modifying a secrets group. In previous versions of Secrets Manager, changes made to a secrets group were not applied until you clicked **Finish** to commit the changes. After this update, changes to a secret group, such as creating a key store or TLS context, are applied as soon as they are created or saved. The **Finish** and **Cancel Edit** buttons are no longer applicable.

## [](#march-30-2020)March 30, 2020

When creating a TLS context using Secrets Manager, the expiration date incorrectly defaults to one year for keystore expirations that are shorter than one year. (SE-15141)

Workaround: Manually enter the correct expiration date in the **Expiration Date** field when creating or editing a TLS context.

## [](#november-9-2019)November 9, 2019

This release has the following known issue:

In the Secret Groups left navigation, **CRL Distributor Config** appears, but it is not yet supported, and you can’t add a Certificate List Distributor (CRL) configuration to your Secret Group.

## [](#january-12-2019)January 12, 2019

This Secrets Manager release has the following fixed issue:

### [](#users-unable-to-perform-actions-in-secrets-manager)Users Unable to Perform Actions in Secrets Manager

When users of business groups accessed the Secrets Manager user interface, the `do not have permission` error occurred when trying to perform actions in Secrets Manager. This happened even though the root organization (or a parent of a business group) had the **API Manager Environments** entitlement.

FIX: If the root organization has the **API Manager Environments** entitlement, users of the child business groups are now able to access Secrets Manager functionality.

For more information about Secrets Manager, see [Secret Groups](https://docs.mulesoft.com/jp/anypoint-security/asm-secret-group-concept)

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)