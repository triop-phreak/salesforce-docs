---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf53be9e275ff11566293a2b4cc2963110466565b40f1b9b40f4dd9f37315d81
title: Add Components to Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-packaging-add.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-packaging-add.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e7a8bf7e6ce3c009befcf596b1061b191637baa7c9b8bbecfc68aad51e45434
products:
  - Salesforce Platform
---
# Add Components to Managed Packages

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

A managed package ensures that your application and other resources are fully upgradeable.

To create and work with managed packages, use a Developer Edition organization and register a namespace prefix. A managed package includes your namespace prefix in the component names and prevents naming conflicts in an installer’s organization.

**note:** For a component to reference a Lightning web component installed from a managed package, [Lightning Web Security (LWS)](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html) must be enabled in the subscriber's org. See [Component Namespaces](https://developer.salesforce.com/docs/platform/lwc/create/create-components-namespace.md).

AppExchange partners have two types of managed packages to choose from: second-generation managed packages (2GP) and first-generation managed packages (1GP). When working with managed packages, follow these guidelines.

- We recommend using 2GP for all new managed packages. To add components to your 2GP, include the components in your package directory and then [create a package version](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_create_pkg_ver.htm).
- Add components to your 1GP by [adding them in your 1GP packaging org](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/uploading_packages.htm).

When you add a component to a package, other components referenced by the component and any resources imported with `@salesforce/*` are automatically included. For more information, see [@salesforce Modules](https://developer.salesforce.com/docs/platform/lwc/reference/reference-salesforce-modules.md).

After a package is released, the component name is locked, but the package developer can still edit these values in a component’s configuration file.

- `apiVersion`
- `description`
- `isExposed` (can only change from `false` to `true`)
- `masterLabel`
- `targetConfigs`
- `targets`

## Considerations When Using `isExposed`

Keep these considerations about the `isExposed` field in mind when working with 1GP, 2GP, and unlocked packages.

- If `isExposed` is `false`, the package developer can remove configuration targets and a public (@api) property from a component. The component isn't available to other namespaces or to Salesforce builders like Lightning App Builder and Experience Builder.
- If `isExposed` is `true` and the component is in a published managed package, the package developer can’t remove configuration targets or a public (`@api`) property from a component. This restriction is enforced even if the target or public property was added after the most recent publication of the package.
- When you delete a Lightning web component with an `isExposed` value of `true`, we recommend a two-stage process to ensure that the deleted component has no dependencies on the other items in the package. [See Remove Components from Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_remove_md_components.htm).
- If `isExposed` is `true`, the component is available to other namespaces, including namespaces outside of a published managed package. The component is also available to Salesforce builders such as Lightning App Builder and Experience Builder.

## Licensing Considerations

By default, LWC doesn't automatically enforce managed package licensing. Users can see and use Lightning web components in a managed package even if they don’t have active licenses for that package. Users can also see and use Lightning web components in a managed package after a trial of that managed package expires. AppExchange partners are responsible for enforcing package licensing in their components.

We recommend that you use an Apex controller that calls either the [`UserInfo.isCurrentUserLicensed(namespace)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_userinfo.htm#apex_System_UserInfo_isCurrentUserLicensed) or [`UserInfo.isCurrentUserLicensedForPackage(packageID)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_userinfo.htm#apex_System_UserInfo_isCurrentUserLicensedForPackage) methods. If `false` is returned, don't render the component. Instead, show a message informing the user they aren't licensed for the managed package.

**See Also**

- [ISVforce Guide](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/)
- [_Second-Generation Managed Packaging Developer Guide_: Components Available in Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm#mdc_lightning_component)
