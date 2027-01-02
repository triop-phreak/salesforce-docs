---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dbe16fd0dde94481bac29421acfbd12e82a70d5537512105845b21a7bfc26ee
title: Develop a Workplace Command Center Solution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-dev-workplace-cc-solution.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-dev-workplace-cc-solution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13726f63ec0dc010caffa97b7868be0927b31d01c97eba4921978ae660c9f39d
products:
  - Work.com
---

# Develop a Workplace Command Center Solution

For the best user experience, develop a solution that integrates with Workplace Command Center.

Workplace Command Center provides a top down view of the readiness states of a workforce, worksites, and the operating profile of a business. Workplace Command Center UI includes:

- A global filter component, allowing the user to filter Command Center components by Location. Location selection changes are communicated to other components using Lightning Message Service.
- Components with visualizations sourced from the Wellness Check survey, including a mapping visualization of site and location status, and charts of wellness responses.
- A public world-wide health visualization provided by Tableau, showing the same data for all customers. Because this is a public component, Tableau licenses are not required.

Ready to learn more?

- **[Create a Workplace Command Center Compatible Lightning Component](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-create-lightning-component.md)**


    Use Workplace Command Center compatible components in your custom solution.

- **[Respond to Location Filter Changes](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-location-filter-changes.md)**


    Custom components should respond to global filter changes if possible, to provide a cohesive Command Center user experience.

- **[Add a Component to Workplace Command Center](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-add-component.md)**


    Users will need to add custom components to the Workplace Command Center.

**See Also**

- [_Github_: Sample solution](https://github.com/forcedotcom/WorkDotCom-Partners)
