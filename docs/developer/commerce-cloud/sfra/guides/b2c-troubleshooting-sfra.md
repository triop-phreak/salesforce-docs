---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d13c4b983beab42dfd09e119e976a99bd508019b384e5e63fa3e586aa940992
title: Troubleshoot SFRA
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfra/guides/b2c-troubleshooting-sfra.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-troubleshooting-sfra.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77cb2db7cac706d1d0f6d0a14195742c182e5bded595ca1e19faf1a577f840ad
products:
  - B2C Commerce
---
# Troubleshoot SFRA

Troubleshoot common SFRA issues.

**tip:** Only existing customers can access some of the links on this page. Visit [Salesforce Commerce Cloud GitHub Repositories and Access](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-github-repo-access.html) for information about how to get access to the repositories.


## Debugging

If you want Salesforce B2C Commerce script debugging capabilities in an IDE other than Eclipse, you must use one of the IDEs supported by the [Dwdebugger](https://github.com/SalesforceCommerceCloud/dwdebugger) repository.

## After Updating the Base Cartridge

In GitHub, you can see the differences between two versions of Nobile_First Reference Architecture (SFRA). This ability lets you quickly identify code that has changed.

Create SFRA as a separate site and import the data for the site to see if the behavior remains the same.

## After Adding SFRA to a New Sandbox

If you've added SFRA to a new sandbox and it doesn't appear to work, check the following:

- Are you on the correct code compatibility version?

- Are you sure that your cartridge path is the same as the cartridges in your workspace?
- If you're using Eclipse, did you check your project references?

## Add an Extra Code Version

If you aren't seeing your changes reflected on the server, try activating a different code version and then reactivating the current code version. If you immediately add an empty code version, you're ready to troubleshoot from the start.

1.  Select **Administration > Code Deployment**.
2.  Click **Add** and enter a name for your new code version.
