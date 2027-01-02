---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 934624b391d35d2f85b5b359f94711be667f84313fc7eb8fe843260fe9c19dc1
title: Workflow Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-workflow-management.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-workflow-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11f61697ec6335e133f952d138e1f3f7009f95f37f1d5ca1c6938b7278848b6a
products:
  - Life Sciences
---

{% include "../../../shared/partials/resource-lsc-customer-engagement-lists.md" %}

# Workflow Management

Configure workflows for Commercial Engagement objects. As users advance records through the steps in a workflow path, unique permissions apply based on each step and the conditions met for that step. Control data permissions for create, update, and delete operations, and control user actions based on a user's role in the workflow. Validate custom business rules and enforce a status transition action checklist. Configure additional actions such as calling Platform Events for both mobile and web platforms.

![Life Sciences Workflow Management entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_workflow_mgmt.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/workflow-management.html).

## Workflow Management Objects in Life Sciences Customer Engagement

{{ resource-lsc-customer-engagement-lists-workflow-management }}

- [Life Science Stage Value Condition](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_lifescistagevaluecond.htm)
- [Presentation Party Access Channel](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_prstpartyaccesschannel.htm)
- [Life Science Conversation Message Template](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_lifesciconvmsgtmpl.htm)

To learn more about all objects used in Life Sciences, see [Life Sciences Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).
