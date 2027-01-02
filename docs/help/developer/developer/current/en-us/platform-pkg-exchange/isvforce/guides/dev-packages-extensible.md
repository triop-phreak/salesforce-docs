---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc95eb446d10f8d502dc3db286979d4bd2156f0fdcebc558121a0c4f89d6fc68
title: Supporting Multiple Editions Using an Extension Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/dev-packages-extensible.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-extensible.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6ddb267c3c535eee82823d79bb63ac67902b6452fab533f1caa43bd4a256217
products:
  - AppExchange
---

# Supporting Multiple Editions Using an Extension Package

This approach uses a base-managed package that contains core app functionality. The base package only contains features supported in Group and Professional Editions. You then use a second managed package, or extension package, that extends and enhances the base package.

The extension package adds more features supported in Enterprise, Unlimited, and Performance Editions. For example, you have a warehouse application that tracks inventory and an extension to this app includes workflow (which isn't available in Group). Your Group and Professional Edition customers can install the base warehouse application, while your other customers install the base package and then the extension package with workflow components.

![Relationship between base and extension packages](https://developer.salesforce.com/docs/media/base_extension_package.png "Using a Base and Extension Package to Support Multiple Editions")

Using extension packages enables you to avoid multiple code sets and to upsell your customers. Upgrading a customer only requires installing the extension package.

To create an extension package:

1.  Create your base-managed package that uses features supported by Group and Professional Editions.
2.  Install your base-managed package in a separate Developer Edition org.
3.  In this org, create your extension package that includes more functionality supported in Enterprise, Unlimited, and Performance Editions. You can reference the base-managed package to avoid duplicating functionality. Any component that references the base-managed package automatically triggers this package to be an extension package.

Because your extension package depends on your base package, it’s important to spend time designing your app and the interfaces between the packages. For example, if the extension package calls an Apex class in the base package, make that Apex class global.

It’s also important to consider the entire application life cycle. For example, if you want to add new features, include them in the appropriate package. Ensure that updates to the base package don’t break the extension package.

**note:** To access history information for custom objects in your extension package, work with the base package owner to enable history tracking in the org for the base package. Enabling history tracking in a base package can result in an error when you install the package and create patch orgs for the extension package.

