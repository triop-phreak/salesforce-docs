---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 286a46af08ece0668cac08e488d4724fbca5fe107561d0a19540d51bf549d2a3
title: First-Generation Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/sharing-apps.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/sharing-apps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d5e2bc6f4782f60d920c0447150743c62a6255b48d4a7cb05e9bc9ffa57379e
products:
  - AppExchange
---

# First-Generation Managed Packages

Managed packages are used by Salesforce partners to distribute and sell applications to customers. Using AgentExchange and the License Management Application (LMA), developers can sell and manage user-based licenses to their app. Managed packages are upgradeable.

**note:** Building a new app? Have you considered using second-generation managed packages? Flexible versioning and the ability to share a namespace across packages are just two reasons why developers love creating second-generation managed packages. We think you’d love it, too. To learn more, see: [Why Switch to Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/why_switch_2GP.htm), and [Comparison of First- and Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_comparison.htm).

- **[Why Switch to Second-Generation Managed Packaging?](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/why-switch-2gp.md)**


    You’ve been using first-generation managed packages to develop your apps, so you’re probably pretty familiar with what works well, and what’s a bit more painful than you’d like. And no doubt, you’re aware that second-generation managed packages is our newer technology, but maybe you aren’t so sure why switching to second-generation managed packaging (managed 2GP) will improve your package development experience. So let’s talk about that.

- **[Move to 2GP: Migrate Your Managed Packages with Ease](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/move-to-second-gen-pkg.md)**


    Are you still using first-generation managed packaging (1GP) for your package development work? If so, you're not alone. Many ISVs like you are looking to move to second-generation managed packaging (2GP) and take advantage of its many benefits.

- **[Register a Namespace for a First-Generation Managed Package](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/register-namespace-prefix.md)**


    A namespace is a one to 15-character alphanumeric identifier that distinguishes your package and its contents from packages of other developers on AgentExchange. Namespace prefixes are case-insensitive. For example, ABC and abc aren’t recognized as unique. Your namespace must be globally unique across all Salesforce orgs.

- **[Create a First-Generation Managed Package Using a UI](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/creating-packages.md)**


    If your goal is to build an app and distribute it on AgentExchange, you use managed packages to do both. Packaging is the container that you fill with metadata, and it holds the set of related features, customizations, and schema that make up your app. A package can include many different metadata components, and you can package a single component, an app, or library.

- **[Create a First-Generation Managed Package using Salesforce DX](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/build-first-gen-dx/sfdx-dev-build-release.md)**


    If you’re an ISV, you want to build a managed package. A managed package is a bundle of components that make up an application or piece of functionality. A managed package is a great way to release an app for sale and to support licensing your features. You can protect intellectual property because the source code of many components isn’t available through the package. You can also roll out upgrades to the package.

- **[Components Available in First-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/first-gen-packageable-components.md)**


    Each metadata component that you include in a first-generation managed package has certain rules that determine its behavior in a subscriber org. Manageability rules determine whether you, or the subscriber, can edit or remove components after the package version is created and installed.

- **[Editable Properties After Package Promotion or Installation](https://developer.salesforce.com/docs/platform/pkg1-dev/metadata-components/mdc-editable-property-definitions.md)**


    Certain properties on metadata components are editable after the managed package is installed.

- **[Behavior of Specific Metadata in First-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-specific-md.md)**


    Learn how profiles and other metadata are handled for first-generation managed packages.

- **[Package and Test Your First-Generation Managed Package](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-testing.md)**


    Learn how to package, upload, and install a beta version of your first-generation managed package as part an iterative development approach. After your beta is up and running, learn how to test, fix, extend, and uninstall the package.

- **[Update Your First-Generation Managed Package](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-upgrading.md)**


    Your app is ready for an update. Learn how to fix small issues with patches and make major changes with upgrades.

- **[Publish Upgrades to First-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/publish-upgrades.md)**


    As a publisher, first ensure that your app is upgradeable by converting it to a managed package.

- **[Manage Licenses for Managed Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/lma/lma-intro.md)**


    Use the License Management App (LMA) to manage leads and licenses for your AgentExchange solutions. By integrating the LMA into your sales and marketing processes, you can better engage with prospects, retain existing customers, and grow your ISV business. The LMA is a managed package that is installed in all partner business orgs (PBO) and includes custom objects that track details on packages, package versions, and licenses.

- **[Manage Features in First-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/fma/fma-manage-features.md)**


    Control how you release features to customers with the Feature Management App (FMA). The FMA extends the functionality of the License Management App (LMA). Use the FMA to manage features as easily as you manage licenses with the LMA.

- **[AgentExchange App Analytics for First-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/app-analytics-intro-1gp.md)**


    AgentExchange App Analytics provides usage data about how subscribers interact with your first-generation (1GP) managed packages and packaged components. You can use these details to identify attrition risks, inform feature development decisions, and improve user experience.

- **[Developing and Distributing Unmanaged Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-developing-unmanaged.md)**


    Unmanaged packages can be used for distributing open-source projects to developers, or as a one-time drop of applications that require customization after installation.
