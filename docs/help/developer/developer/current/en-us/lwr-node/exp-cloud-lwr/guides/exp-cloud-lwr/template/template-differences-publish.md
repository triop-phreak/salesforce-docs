---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 929bb2f3befbf2c90ccfa1d385b65de5e2f12c4d0984561d9a6c766d1177aa3d
title: New Publishing Model for LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/template/template-differences-publish.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-publish.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a91940c3ba3372d49312d14173e8c46491cb09d1d19555e6d3a6a6377eb7638
products:
  - Experiences
---

# New Publishing Model for LWR Sites

LWR sites in Experience Cloud take advantage of a new publishing paradigm, where components are frozen when the site is published and served statically at runtime.

This new paradigm allows LWR sites to deliver components and data as efficiently as possible, but it also introduces some caveats and limitations when managing your site and writing components.

In Aura sites, Lightning components (both Lightning web components and Aura components) are delivered dynamically. So when you update a custom component that’s currently used in an Aura site, your component changes go live immediately without publishing the site. However, in LWR sites, you must publish your site before any changes, such as bug fixes or new features, can propagate to standard, custom, or managed components.

**note:** When you preview your site in Experience Builder, Lightning web components are served dynamically, which means the preview always shows the most up-to-date versions of your components and data.

## Which Features Are Affected?

This table explains which features are affected by the new publishing model.

|Feature|You must republish your LWR site...|
|-------|-----------------------------------|
|Lightning web components|When:<ul><li>You update a Lightning web component that’s being used in an LWR site.</li><li>Salesforce updates out-of-the-box components.</li></ul><br/>Until you republish the site, it uses the version of the previously published component’s source code, which can cause issues at runtime.|
|Managed package components|When you upgrade components from a managed package that are already in your site. <br/>Until you republish the site, it uses the version of the previously published component’s source code, which can cause issues at runtime.|
|Labels|When you update a custom label or want updated labels from Salesforce.|

