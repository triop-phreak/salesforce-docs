---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2941232c1ba5f5501069d05c36fdf192f401dc3e00bc5518490f1aa879a596cb
title: How to Choose Lightning Web Components or Aura
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/get-started-lwc-or-aura.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-started-lwc-or-aura.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51e36a3e50616cb0fc909c0c855012878fcb51a594c8162d63a9c328de6be048
products:
  - Salesforce Platform
---
# How to Choose Lightning Web Components or Aura

Lightning web components perform better and are easier to develop than Aura components. However, when you develop Lightning web components, you also may need to use Aura, because LWC doesn’t yet support everything that Aura does.

How do you decide which components to develop as Lightning web components and which to develop as Aura components?

**Always choose Lightning Web Components unless you need a feature that isn’t supported.**

To use an [unsupported experience or feature](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-supported-experiences.md) or to use an [unsupported interface](https://developer.salesforce.com/docs/platform/lwc/migrate/migrate-interfaces.md), develop a Lightning web component and wrap it in an Aura component that simply accesses the experience, feature, or interface.

**note:** A Lightning web component can’t contain an Aura component. When you develop a Lightning web component, its DOM subtree must be composed entirely of Lightning web components.

To use a [base component](https://developer.salesforce.com/docs/platform/lwc/migrate/migrate-base-components.md) that isn’t available as a Lightning web component, you may need to develop everything (or nearly everything) in Aura.

**See Also**

- [Case Study: DreamHouse Gains Speed by Switching to LWC](https://developer.salesforce.com/blogs/2019/06/case-study-dreamhouse-gains-speed-by-switching-to-lwc.html)
