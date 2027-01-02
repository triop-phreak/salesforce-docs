---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19e0d1b61145a062565b5c199047b62f7cbe3b255db8d3e34a21639743a4f267
title: Know Your Orgs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-before-know-orgs.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-before-know-orgs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 604fbe19644f084ec7c181058ae7980de17451e54c6041c5a633a615ee6419b1
products:
  - Salesforce Platform
---

# Know Your Orgs

Some of the orgs that you use with unlocked packaging have a unique purpose.

## Choose Your Dev Hub Org

Use the Dev Hub org for these purposes.

When you create an unlocked package using Salesforce CLI, you associate the package with a specific Dev Hub org. When you’re ready to define and create a package for production use, be sure to create the package using the Dev Hub in one of your production orgs.

The Dev Hub org is the owner of all unlocked packages you create, and is used:

- To link your namespaces if you want to create namespaced unlocked packages
- To authorize and run your `sf package` commands

If an unlocked package is associated with a non-production Dev Hub org, and that org expires or becomes inactive, the installed package can't be updated, and new attempts to install the package may fail.

## Namespace Org

If you are using a namespace, you must create an org for the sole purpose of specifying the namespace for your package. We refer to this org as your namespace org.. If you want to use the namespace strictly for testing, choose a disposable namespace.

After you create a namespace org and use it to specify your namespace, open your Dev Hub org and link the namespace org to your Dev Hub org.

## Other Orgs

When you work with packages, you also use these orgs:

- You can create scratch orgs on the fly to use while testing your packages.
- The target or installation org is where you install the package.
