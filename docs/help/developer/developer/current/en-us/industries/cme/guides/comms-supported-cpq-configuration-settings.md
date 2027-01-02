---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db792ef89d1dfc0ed01de3a0a639996410d840a7c6e0bf85358a560bfa41eade
title: Supported CPQ Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-supported-cpq-configuration-settings.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-supported-cpq-configuration-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c27a7fc0d0d40d96e26e141c64f5f6101327930366ba36ce4cd010369f2daf66
products:
  - Industry Solutions
---
# Supported CPQ Settings

Standard Digital Commerce supports specific CPQ configuration settings.

## Custom Settings

<sfdocstbl><table><col /><col /><col /><thead><tr><th>Custom Setting</th><th>Description</th><th>Values</th></tr></thead><tbody><tr><td>ExcludedCatalogProductDefinitionJobs</td><td><p>Use this setting to skip one or more jobs when executing the catalog product cache definition jobs. Specify the jobs to skip as a comma separated list.</p> <p>For example: <code>GetOffers,GetContainOffers,MatrixJobs</code></p></td><td><p>GetOffers</p> <p>GetContainOffers (default)</p> <p>GetOffersHierarchyHelper</p> <p>GetOfferDetails</p> <p>GetPrices</p> <p>GetJobs</p> <p>CompileJobs</p> <p>MatrixJobs</p></td></tr></tbody></table></sfdocstbl>

## Configuration Settings

Standard Digital Commerce supports specific CPQ configuration settings. For more information on CPQ configuration settings, see [CPQ Configuration Settings Reference](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_configuration_settings_reference_148927.htm&type=5).

- CacheEnabled

- CustomRuleMessageFieldName

- ContextRulesEnabled

- DeleteServices

- DefaultPricingPlan

- CacheAPI.GetOffersCacheRecLimit

- CacheAPI.MaxGetOffersCacheRecLimit

- CacheAPI.GetRelOffersCacheRecLimit

- CacheAPI.MaxGetRelOffersCacheRecLimit

- CacheAPI.CombinationLimit

- CacheAPI.MaxCombinationLimit

- CacheAPI.CustomGroupContextItems

- CacheAPI.IncludeParentContextPLEs

- CacheAPI.GenericOffersAttribute

- CacheAPI.SkinnyCtxDmsnCombinations

- CacheAPI.GetRelOffersCacheRecComLimit

- UOWMode
