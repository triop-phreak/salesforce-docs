---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c234603caf3432f57d395a4ee796df8f309bb0247ce1d553d49a3a356466ede
title: Determine if Lightning Web Security Affects Your Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/lws/lws-components-affected.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-components-affected.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8298bcd05af6a5ad741b09156b458df814fd8ea50a7a5dd17571d0ce7aa999f1
products:
  - Security
---
# Determine if Lightning Web Security Affects Your Org

Lightning Web Security (LWS) is generally available for Lightning web components (LWC) and Aura components. LWS affects custom Lightning components created in your org or installed through packages.

If you’re unsure whether your org has custom Lightning components, use Setup to list the components in your org.

From Setup, in the Quick Find box, enter `Lightning Components` and select **Lightning Components**.

![Setup’s Lightning Components page lists components in an org](https://developer.salesforce.com/media/setup_component_list.png)

The Lightning Components page lists your org’s components, indicating the component type and whether the component is from a managed package.

- The Type column specifies LWC or Aura.
- The ![Managed package icon](https://developer.salesforce.com/media/icoManagedInstalled.png) icon indicates a component is from a managed package. Only the owner of the AppExchange app can modify the managed package. If there isn’t an icon, then the component isn’t managed, and you can modify the component’s code.

**tip:** If the Lightning Components list is empty, then your org doesn’t have any custom Lightning components. Lightning Web Security doesn’t affect your org.

If custom Lightning components are listed, see [When to Enable Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-when.md).
