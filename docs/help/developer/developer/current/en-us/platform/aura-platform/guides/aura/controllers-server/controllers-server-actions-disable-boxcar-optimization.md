---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bac3af3da28443b0716f022741d50745ce68620bf904e5bd67236724b38b4298
title: Disable Dynamic Boxcar Optimization for Aura Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-actions-disable-boxcar-optimization.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-disable-boxcar-optimization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b382cb73a203b59ea61d426a9ced9f8d53284c02271c9bd49eb7352314f21dd
products:
  - Salesforce Platform
---

# Disable Dynamic Boxcar Optimization for Aura Actions

Dynamic boxcar optimization improves performance for most Lightning components and apps, including Lightning Experience itself. If your org has components that are adversely affected by dynamic boxcar optimization, you can disable it for your org in Setup.

Dynamic boxcar optimization was introduced in Winter ’26, and improves the performance of the Lightning Components Framework for all orgs. You should only disable it if your component code contains timing dependencies that depend on standard boxcar grouping. Treat such dependencies as software defects that need to be corrected.

1.  From Setup, in the Quick Find box, enter `Session Settings`, and then select **Security** | **Session Settings**.

2.  In the **Aura action Settings** section, check the **Disable new Aura boxcar mechanism that efficiently batches Aura actions across available XHR slots for optimal performance** option.

3.  Click **Save**.


We strongly recommend that you only disable dynamic boxcar optimization as a temporary measure while you correct your component code. Sequential or synchronous timing dependencies in your code are to be avoided, no matter which boxcar’ing strategy is enabled for your org.

