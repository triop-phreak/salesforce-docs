---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 760841ce1e7538ca5d4adb5bc465cb34c830e096d0d0c7e0c56113983ac28054
title: Enable Third-Party Components to Run When Lightning Locker Is Off
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-security-locker-off-components.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-locker-off-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fa3bd3ac9d70949ee27e42ffd48dd235498f6dac453892bf0fe160a4bbe3bfa
products:
  - Experiences
---

# Enable Third-Party Components to Run When Lightning Locker Is Off

If you turn off Lightning Locker in your Experience Builder site, any third-party components installed from a managed package must be configured to be available at design time and render at runtime.

You can turn off Lightning Locker from the Relaxed CSP or Strict CSP security levels.

If LWS is enabled in the org, when you disable Lightning Locker in an Aura site, you actually disable LWS in the site. If you disable Lightning Locker in the LWR site, the site’s instance of LWS is disabled, even if LWS is enabled in the org. LWR sites can include third party libraries without disabling Lightning Locker or LWS. For more information see [Integrate Third-Party Libraries Using the Privileged Script Tag](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/advanced_privileged_script.htm) in *LWR Sites for Experience Cloud*.

**note:** Turning off Lightning Locker can introduce security flaws to your site. Disable Lightning Locker only as a last resort.

## Configure Third-Party Aura Components to Run Without Lightning Locker

For third-party Aura components, managed package developers must configure the `lightningcommunity:allowInRelaxedCSP` interface for the component.

## Configure Third-Party Lightning Web Components to Run Without Locker

For third-party Lightning web components, managed package developers must configure the `lightningCommunity__RelaxedCSP` value in the `capability` tag of the component’s configuration file.

**See Also**  


-   [ExperienceBundle for Experience Builder Sites](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-migrate-expbundle.md)
-   [*Experience Cloud Help*: Select a Security Level in Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.networks_security_csp_scriptlevel.htm&type=5)
-   [*Salesforce Help*: Where to Allowlist Third-Party Hosts for Experience Builder Sites](https://help.salesforce.com/articleView?id=experience.networks_security_csp_allow.htm&type=5)
-   [*Lightning Web Component Reference*: Allow In Relaxed Csp](https://developer.salesforce.com/docs/component-library/bundle/lightningcommunity:allowInRelaxedCSP/documentation)
-   [*Lightning Web Components Developer Guide*: XML Configuration File Elements](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/reference_configuration_tags)

